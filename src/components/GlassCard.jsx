function GlassCard({ children, className = "" }) {
    return (
        <div
            className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)] ${className}`}
        >
            {children}
        </div>
    );
}

export default GlassCard;