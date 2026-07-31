function GlassCard({ children, className = "" }) {
    return (
        <div
            className={`rounded-3xl border border-white/10 bg-white/[0.035] backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.25)] transition-all duration-300 ${className}`}
        >
            {children}
        </div>
    );
}

export default GlassCard;