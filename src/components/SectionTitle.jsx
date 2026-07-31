function SectionTitle({
    eyebrow,
    title,
    description,
    align = "left",
    titleClassName = "text-5xl",
}) {
    return (
        <div
            className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""
                }`}
        >
            {eyebrow && (
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#ffb829]">
                    {eyebrow}
                </p>
            )}

            <h2 className={`mt-5 font-bold leading-tight text-white ${titleClassName}`}>
                {title}
            </h2>

            {description && (
                <p
                    className={`mt-6 max-w-[520px] text-lg font-extralight leading-relaxed text-[#bdbdbd] ${align === "center" ? "mx-auto" : ""
                        }`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}

export default SectionTitle;