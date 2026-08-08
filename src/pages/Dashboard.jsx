import { useLocation, useNavigate } from 'react-router';
import { useAuth } from "../context/AuthContext"
import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiClient';
import Spinner from '../components/Spinner';

export default function Dashboard() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(true);
    const password = "dummypass";
    useEffect(() => {
        async function getMe() {
            try {
                setLoading(true);
                const res = await apiFetch("/api/auth/me", { method: "GET" });
                if (!res.ok) throw new Error("Something went wrong")
                const data = await res.json();
                setEmail(data.email)

            } catch (error) {
                console.log(error)
            }
            finally {
                setLoading(false)
            }
        }
        getMe();
    }, [])
    const navigate = useNavigate();

    // THIS IS TEMPORARY TESING FUNCTION DELETE AS SOON AS POSSIBLE ====.///////////////

    async function handleBtn() {
        try {
            setLoading(true);
            const res = await apiFetch("/api/auth/me", { method: "GET" });
            const data = await res.json();

            // if (!res.ok) throw new Error("Something went wrong")
            setEmail(data.email)

        } catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    if (loading) return <Spinner message="Loading dashboard..." />
    if (!email) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
                <div className="text-center">
                    <p className="text-slate-400 text-lg mb-4">No login data found.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-colors cursor-pointer"
                    >
                        Go to Login
                    </button>
                </div>
            </div>
        );
    }

    async function handleLogout() {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/logout`, { method: "POST", credentials: "include" });
        if (!res.ok) return
        navigate("/", { replace: true })
    }



    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
            {/* Ambient glow */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/8 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-violet-500/8 rounded-full blur-3xl" />

            {/* Top bar */}
            <nav className="relative z-10 border-b border-white/5 backdrop-blur-md bg-white/[0.02]">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white tracking-tight">Dashboard</h2>
                    <button
                        onClick={handleLogout}
                        className="px-5 py-2 text-sm font-medium text-slate-300 border border-white/10 rounded-lg hover:bg-white/5 hover:text-white transition-all duration-200 cursor-pointer"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
                {/* Welcome */}
                <div className="mb-10">
                    <p className="text-indigo-400 text-sm font-medium mb-1">Welcome back</p>
                    <h1 className="text-4xl font-bold text-white tracking-tight">
                        Hello, <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">{email.split('@')[0]}</span>
                    </h1>
                    <p className="text-slate-400 mt-2">Here are the credentials used to sign in.</p>
                </div>

                {/* Credentials Card */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/5">
                    <div className="px-8 py-5 border-b border-white/5 bg-white/[0.02]">
                        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Login Credentials</h3>
                    </div>

                    <div className="divide-y divide-white/5">
                        {/* Email row */}
                        <div className="px-8 py-6 flex items-center gap-5">
                            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Email</p>
                                <p className="text-white font-medium truncate">{email}</p>
                            </div>
                        </div>

                        {/* Password row */}
                        <div className="px-8 py-6 flex items-center gap-5">
                            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                                </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Password</p>
                                <p className="text-white font-medium truncate">{password}</p>
                            </div>
                        </div>
                        <div>
                            <button onClick={handleBtn} className='bg-red-500 text-white mx-10 my-10 px-4 py-2 cursor-pointer hover:shadow-xl hover:scale-110 rounded-lg hover:rounded-2xl'>
                                Hello
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}