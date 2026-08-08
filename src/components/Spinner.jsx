export default function Spinner({ message = "Loading..." }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
            {/* Ambient glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

            <div className="relative flex flex-col items-center gap-6">
                {/* Spinner ring */}
                <div className="relative w-16 h-16">
                    {/* Outer ring */}
                    <div
                        className="absolute inset-0 rounded-full border-2 border-white/5"
                    />
                    {/* Spinning gradient arc */}
                    <div
                        className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
                        style={{
                            borderTopColor: '#818cf8',
                            borderRightColor: '#818cf850',
                            animationDuration: '0.8s',
                        }}
                    />
                    {/* Inner glow dot */}
                    <div className="absolute inset-3 rounded-full bg-indigo-500/10 backdrop-blur-sm border border-indigo-400/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                    </div>
                </div>

                {/* Message */}
                <p className="text-sm font-medium text-slate-400 tracking-wide animate-pulse">
                    {message}
                </p>
            </div>
        </div>
    );
}
