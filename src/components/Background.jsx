function Background() {
    return (
        <>
            {/* Main glow */}
            <div className="fixed inset-0 -z-50 overflow-hidden">
                <div className="absolute -top-72 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[180px]" />

                <div className="absolute bottom-0 left-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[180px]" />

                <div className="absolute right-0 top-1/3 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-[180px]" />
            </div>

            {/* Grid */}
            <div
                className="fixed inset-0 -z-40 opacity-[0.035]"
                style={{
                    backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
                    backgroundSize: "70px 70px",
                }}
            />
        </>
    );
}

export default Background;