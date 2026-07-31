function Badge({ children }) {
    return (
        <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-sm text-sky-400">
            {children}
        </span>
    );
}

export default Badge;