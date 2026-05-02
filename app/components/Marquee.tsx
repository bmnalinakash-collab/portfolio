export default function Marquee() {
    return (
        <div className="marquee-section">
            <p className="marquee-label">Currently Exploring</p>
            <div className="marquee-track">
                <div className="marquee-item"><span className="dot"></span>LangChain & Agent Frameworks</div>
                <div className="marquee-item"><span className="dot"></span>Retrieval-Augmented Generation</div>
                <div className="marquee-item"><span className="dot"></span>Multi-Modal AI</div>
                <div className="marquee-item"><span className="dot"></span>Fine-Tuning LLMs</div>
                <div className="marquee-item"><span className="dot"></span>AI Product Design</div>
                <div className="marquee-item"><span className="dot"></span>Advanced Prompt Engineering</div>
                <div className="marquee-item"><span className="dot"></span>Vector Databases</div>
                <div className="marquee-item"><span className="dot"></span>Knowledge Graphs</div>
                {/* Duplicate for seamless loop */}
                <div className="marquee-item"><span className="dot"></span>LangChain & Agent Frameworks</div>
                <div className="marquee-item"><span className="dot"></span>Retrieval-Augmented Generation</div>
                <div className="marquee-item"><span className="dot"></span>Multi-Modal AI</div>
                <div className="marquee-item"><span className="dot"></span>Fine-Tuning LLMs</div>
                <div className="marquee-item"><span className="dot"></span>AI Product Design</div>
                <div className="marquee-item"><span className="dot"></span>Advanced Prompt Engineering</div>
                <div className="marquee-item"><span className="dot"></span>Vector Databases</div>
                <div className="marquee-item"><span className="dot"></span>Knowledge Graphs</div>
            </div>
        </div>
    );
}
