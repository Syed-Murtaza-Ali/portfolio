import clsx from "clsx";

function Button({
    children,
    primary = false,
    href,
    className = "",
    ...props
}) {
    const classes = clsx(
        "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300",
        primary
            ? "bg-sky-500 text-white hover:-translate-y-0.5 hover:bg-sky-400 hover:shadow-[0_10px_35px_rgba(14,165,233,.35)]"
            : "border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]",
        className
    );

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {children}
            </a>
        );
    }
    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}

export default Button;