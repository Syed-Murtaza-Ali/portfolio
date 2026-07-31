function Badge({ children }) {
    return (
        <span className="rounded-full border border-electric-iris/20 bg-electric-iris/10 px-3 py-1 text-sm text-electric-iris">
            {children}
        </span>
    );
}

export default Badge;