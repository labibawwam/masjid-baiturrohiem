'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'

export default function LoginForm() {
    const { login } = useAuth({
        middleware: 'guest',
        redirectIfAuthenticated: '/dashboard',
    })

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<any>([])

    useEffect(() => {
        const savedEmail = localStorage.getItem('remembered_email')
        if (savedEmail) setEmail(savedEmail)
    }, [])

    const submitForm = async (event: React.FormEvent) => {
        event.preventDefault()
        localStorage.setItem('remembered_email', email)
        login({ email, password, remember: true, setErrors, setStatus: () => {} })
    }

    return (
        <form className="space-y-6" onSubmit={submitForm}>
            {/* Input Email */}
            <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-700 ml-0.5">
                    Email Work
                </label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 bg-white border border-zinc-200 rounded-lg focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-[15px] text-zinc-900 placeholder:text-zinc-400"
                    placeholder="nama@baiturrohiem.com"
                />
                {errors.email && (
                    <p className="text-xs text-red-500 font-medium mt-1.5 ml-0.5 leading-none">✕ {errors.email}</p>
                )}
            </div>

            {/* Input Password */}
            <div className="space-y-1.5">
                <div className="flex justify-between items-center px-0.5">
                    <label className="text-sm font-medium text-zinc-700">Password</label>
                </div>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 bg-white border border-zinc-200 rounded-lg focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-[15px] text-zinc-900 placeholder:text-zinc-400"
                    placeholder="••••••••"
                />
            </div>

            {/* SaaS Button */}
            <button
                type="submit"
                className="w-full py-3 px-4 font-semibold text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.05)] active:scale-[0.98] cursor-pointer text-sm"
            >
                Masuk ke Dashboard
            </button>

            {/* Optional Sign Up Link */}
           
        </form>
    )
}