import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero section">
            <div className="glow-bg"></div>

            <div className="container hero-container">
                <div className="hero-content">
                    <div className="badge glass-panel">
                        <span className="pulse-dot"></span>
                        Available for Internships
                    </div>

                    <h1 className="hero-title reveal">
                        Hi, I'm <br />
                        <span className="gradient-text type-effect">Rymark Guardian</span> <br />
                    </h1>

                    <p className="hero-subtitle reveal" style={{ transitionDelay: '0.1s' }}>
                        Transforming coffee into code. Passionate about building <br /> scalable web applications and learning new technologies.
                    </p>

                    <div className="hero-cta reveal" style={{ transitionDelay: '0.2s' }}>
                        <button
                            className="btn btn-secondary glass-panel"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Contact Me
                        </button>
                    </div>
                </div>
                <div className="hero-visual reveal" style={{ transitionDelay: '0.3s' }}>
                    <div className="visual-circle glass-panel">
                        <div className="tech-icon floating-1">⚛️</div>
                        <div className="tech-icon floating-2">🧠</div>
                        <div className="tech-icon floating-3">🌐</div>
                        <div className="tech-icon floating-4">💻</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
