import useSWR from 'swr'
import axios from '@/lib/axios'
import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'

export const useAuth = ({ middleware, redirectIfAuthenticated } = {}) => {
    const router = useRouter()
    const params = useParams()

    // 1. Ambil data user yang sedang login dari Laravel
    const { data: user, error, mutate } = useSWR('/api/user', () =>
        axios
            .get('/api/user')
            .then(res => res.data)
            .catch(error => {
                if (error.response?.status !== 409) throw error
                router.push('/verify-email')
            }),
    )

    // 2. Fungsi CSRF (Kunci Pengaman)
    const csrf = () => axios.get('/sanctum/csrf-cookie')

    // 3. Fungsi Login
    const login = async ({ setErrors, setStatus, ...props }) => {
        await csrf()
        
        // PERBAIKAN: Gunakan tanda tanya (?) agar tidak error jika setStatus tidak dikirim
        setErrors([])
        setStatus?.(null) 

        axios
            .post('/login', props)
            .then(() => mutate()) // Update data user setelah login
            .catch(error => {
                if (error.response?.status !== 422) throw error
                setErrors(error.response.data.errors)
            })
    }

    // 4. Fungsi Logout
    const logout = async () => {
        if (!error) {
            await axios.post('/logout').then(() => mutate())
        }
        window.location.pathname = '/login'
    }

    // 5. Logika Proteksi Halaman (Middleware)
    useEffect(() => {
        if (middleware === 'guest' && redirectIfAuthenticated && user)
            router.push(redirectIfAuthenticated)
        if (middleware === 'auth' && error) logout()
    }, [user, error])

    return {
        user,
        login,
        logout,
    }
}