function SectionTitle({
    eyebrow,
    title,
    description,
    align = "left",
    titleClassName = "text-4xl md:text-5xl",
}) {
    return (
        <div
            className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""
                }`}
        >
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-sky-400">
                {eyebrow}
            </p>

            <h2 className={`mt-5 font-bold leading-tight tracking-tight text-white ${titleClassName}`}>
                {title}
            </h2>

            {description && (
                <p className="mt-6 text-lg leading-8 text-gray-400">
                    {description}
                </p>
            )}
        </div>
    );
}

export default SectionTitle;