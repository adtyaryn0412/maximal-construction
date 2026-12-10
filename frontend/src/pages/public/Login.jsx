import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import PasswordToggleButton from '../../components/PasswordToggleButton';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [rememberMe, setRememberMe] = useState(
        () => localStorage.getItem('remember_me') === 'true'
    );
    const [email, setEmail] = useState(() =>
        localStorage.getItem('remember_me') === 'true'
            ? localStorage.getItem('remembered_email') || ''
            : ''
    );
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRememberChange = (e) => {
        const checked = e.target.checked;
        setRememberMe(checked);
        if (!checked) {
            localStorage.removeItem('remember_me');
            localStorage.removeItem('remembered_email');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await api.post('/login', { email, password });
            if (rememberMe) {
                localStorage.setItem('remember_me', 'true');
                localStorage.setItem('remembered_email', email);
            } else {
                localStorage.removeItem('remember_me');
                localStorage.removeItem('remembered_email');
            }
            login(res.data.user, res.data.token);
            navigate('/dashboard');
        } catch (err) {
            if (err.response?.status === 429) {
                setError(err.response.data.message);
            } else if (err.response?.data?.errors) {
                const firstError = Object.values(err.response.data.errors)[0][0];
                setError(firstError);
            } else {
                setError('Terjadi kesalahan. Silakan coba lagi.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center p-4 overflow-hidden font-['Montserrat']">
            {/* Background Image with Blur */}
            <div className="absolute inset-0 z-0">
                <div
                    className="w-full h-full bg-cover bg-center absolute inset-0"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600')",
                    }}
                ></div>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            </div>

            {/* Modal Card */}
            <div className="relative z-10 w-full max-w-5xl bg-white rounded-3xl shadow-[0px_10px_40px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col md:flex-row min-h-[600px] animate-slide-in-right">
                {/* Tombol Kembali (Absolute di seluruh card) */}
                <Link
                    to="/"
                    className="absolute top-6 right-6 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100/80 backdrop-blur hover:bg-zinc-200 text-zinc-600 hover:text-black transition-all group shadow-sm"
                    aria-label="Kembali ke beranda"
                    title="Kembali ke Beranda"
                >
                    <span className="material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform">close</span>
                </Link>

                {/* Left Side: Image */}
                <div className="hidden md:block md:w-1/2 relative bg-zinc-900">
                    <img 
                        src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200" 
                        alt="Construction Site"
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/60"></div>
                </div>

                {/* Right Side: Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white relative">
                    <div className="w-full flex flex-col gap-8">
                    <div className="flex flex-col gap-base">
                        <span className=" text-xs text-on-surface-variant uppercase tracking-widest">
                            Maximal Construction
                        </span>
                        <h1 className="font-display-lg text-3xl text-on-surface mb-2">Selamat Datang Kembali</h1>
                        <p className=" text-on-surface-variant">
                            Silakan masukkan email dan kata sandi Anda untuk mengakses dasbor.
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-gutter">
                        <div className="flex flex-col gap-base">
                            <label className=" text-xs text-on-surface" htmlFor="email">
                                Alamat Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onInvalid={(e) => e.target.setCustomValidity('Silakan isi alamat email Anda.')}
                                onInput={(e) => e.target.setCustomValidity('')}
                                placeholder="nama@email.com"
                                className="w-full h-12 px-4 bg-surface rounded-lg border border-outline-variant focus:border-outline focus:ring-2 focus:ring-outline/20 transition-all text-on-surface outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-base">
                            <label className=" text-xs text-on-surface" htmlFor="password">
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onInvalid={(e) => e.target.setCustomValidity('Silakan isi kata sandi Anda.')}
                                    onInput={(e) => e.target.setCustomValidity('')}
                                    placeholder="••••••••"
                                    className="w-full h-12 px-4 pr-11 bg-surface rounded-lg border border-outline-variant focus:border-outline focus:ring-2 focus:ring-outline/20 transition-all text-on-surface outline-none"
                                />
                                <PasswordToggleButton
                                    show={showPassword}
                                    onToggle={() => setShowPassword(!showPassword)}
                                    label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between items-center">
                            <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={handleRememberChange}
                                    className="peer sr-only"
                                />
                                <span
                                    className={`w-4 h-4 rounded flex items-center justify-center border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-craftsman-gold/40 ${
                                        rememberMe
                                            ? 'bg-craftsman-gold border-craftsman-gold text-primary shadow-sm'
                                            : 'bg-surface border-outline-variant group-hover:border-craftsman-gold/70'
                                    }`}
                                >
                                    <svg
                                        className={`w-3 h-3 transition-transform duration-200 ${
                                            rememberMe ? 'scale-100' : 'scale-0'
                                        }`}
                                        viewBox="0 0 12 12"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="2.5 6.5 5 9 9.5 3.5" />
                                    </svg>
                                </span>
                                <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                                    Ingat saya
                                </span>
                            </label>
                            <a href="#" className="text-sm text-on-surface hover:underline">
                                Lupa Kata Sandi?
                            </a>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-craftsman-gold hover:opacity-90 text-primary rounded-lg  flex justify-center items-center gap-2 transition-all shadow active:scale-[0.98] disabled:opacity-50"
                        >
                            {loading ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>

                    <div className="text-center mt-4">
                        <span className="text-sm text-on-surface-variant">Belum punya akun? </span>
                        <Link to="/register" className="text-sm font-semibold text-on-surface hover:text-craftsman-gold transition-colors no-underline">
                            Daftar Sekarang
                        </Link>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
