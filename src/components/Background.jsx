import ParticleField from "./ParticleField";

function Background() {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-black">
            <div className="absolute -top-72 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#8052ff]/[0.06] blur-[180px]" />
            <div className="absolute bottom-0 left-0 h-[450px] w-[450px] rounded-full bg-[#15846e]/[0.06] blur-[180px]" />
            <div className="absolute right-0 top-1/3 h-[450px] w-[450px] rounded-full bg-[#ffb829]/[0.04] blur-[180px]" />
            <ParticleField count={55} className="absolute inset-0" />
        </div>
    );
}

export default Background;