import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router';
import { apiFetch } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';

export default function HomeLogin() {
    const [email, setEmail] = useState('test@test.com');
    const [password, setPassword] = useState('test');
    const [error, setError] = useState(null);
    const [isExiting, setIsExiting] = useState(false);
    const navigate = useNavigate();
    const { setAccessTokenState } = useAuth();

    useEffect(() => {
        if (!error) return;
        const exitTimer = setTimeout(() => setIsExiting(true), 2150);
        const clearTimer = setTimeout(() => {
            setError(null);
            setIsExiting(false);
        }, 2500);
        return () => {
            clearTimeout(exitTimer);
            clearTimeout(clearTimer);
        };
    }, [error]);

    const dismissError = () => {
        setIsExiting(true);
        setTimeout(() => {
            setError(null);
            setIsExiting(false);
        }, 350);
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/login`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email,
                password
            })
        });

        if (!res.ok) {
            const data = await res.json();
            setIsExiting(false);
            setError(data.message)
            return;
        }

        const data = await res.json();
        setAccessTokenState(data.accessToken);
        navigate('/portal/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">

            {/* Error Toast */}
            {error && (
                <div className={`fixed top-6 right-6 z-50 ${isExiting ? 'toast-exit' : 'toast-enter'}`}>
                    <div className="backdrop-blur-xl bg-red-950/60 border border-red-500/20 rounded-2xl shadow-2xl shadow-red-500/10 overflow-hidden min-w-[320px] max-w-[420px]">
                        <div className="flex items-start gap-3 px-5 py-4">
                            {/* Error icon */}
                            <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/20 flex items-center justify-center mt-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                </svg>
                            </div>
                            {/* Message */}
                            <div className="flex-1 min-w-0 pt-0.5">
                                <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">Error</p>
                                <p className="text-sm text-red-100/90 leading-relaxed">{error}</p>
                            </div>
                            {/* Close button */}
                            <button
                                onClick={dismissError}
                                className="flex-shrink-0 w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer mt-0.5"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-300/60 hover:text-red-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        {/* Progress bar */}
                        <div className="h-[2px] bg-red-900/30 w-full">
                            <div className="h-full bg-gradient-to-r from-red-500 to-rose-400 toast-progress-bar" />
                        </div>
                    </div>
                </div>
            )}
            {/* Ambient glow effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

            <div className="relative z-10 w-full max-w-md mx-4">
                {/* Card */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-2xl shadow-indigo-500/5">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 mb-5 shadow-lg shadow-indigo-500/30">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h1>
                        <p className="text-slate-400 mt-2 text-sm">Sign in to continue to your dashboard</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-6">
                        {/* Email */}
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-slate-300 block">
                                Email Address
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                    </svg>
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-300 hover:bg-white/[0.07]"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium text-slate-300 block">
                                Password
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                                    </svg>
                                </div>
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-300 hover:bg-white/[0.07]"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full py-3.5 px-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:from-indigo-500 hover:to-violet-500 active:scale-[0.98] transition-all duration-300 cursor-pointer"
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}