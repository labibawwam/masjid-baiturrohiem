import Axios from 'axios';

const axios = Axios.create({
    // URL Backend Laravel kamu
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000',
    
    // Header wajib agar Laravel mengenali request sebagai AJAX (untuk API)
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
    
    // WAJIB: Agar cookie login (session) dikirimkan di setiap request
    withCredentials: true, 
    
    // Mencegah error jika Laravel mengirim status code di luar 2xx
    withXSRFToken: true,
});

export default axios;