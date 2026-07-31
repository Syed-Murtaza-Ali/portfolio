import clsx from "clsx";

function Button({
    children,
    primary = false,
    href,
    external = false,
    className = "",
    ...props
}) {
    const classes = clsx(
        "inline-flex items-center justify-center text-sm font-semibold uppercase tracking-[0.025em] transition-all duration-300",
        primary
            ? "rounded-full bg-[#8052ff] px-6 py-3.5 text-white hover:-translate-y-0.5 hover:brightness-110"
            : "px-2 py-1 text-white/90 hover:text-[#ffb829]",
        className
    );

    if (href) {
        return (
            <a
                href={href}
                className={classes}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...props}
            >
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