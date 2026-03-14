import './About.css';

const About = () => {
    const skills = [
        { category: "Languages", items: ["Python", "JavaScript", "Java", "C++"] },
        { category: "Frontend", items: ["React", "HTML/CSS"] },
    ];

    return (
        <section id="about" className="about section">
            <div className="container">
                <h2 className="section-title reveal">
                    About <span>Me</span>
                </h2>

                <div className="about-content">
                    <div className="about-text glass-panel reveal">
                        <h3>Background</h3>
                        <p>
                            I am Rymark Guardian, a third-year Information Technology student at Lyceum of Alabang inc. with a passion for creating elegant,
                            efficient, and user-centric software solutions. My academic journey has equipped me with a strong
                            foundation in algorithms and data structures, while my personal projects have allowed me to explore
                            modern web development.
                        </p>
                        <p>
                            Currently seeking a Summer 2026 Software Engineering Internship where I can contribute to meaningful
                            projects and learn from experienced professionals.
                        </p>

                        <div className="education-box mt-4">
                            <h4>B.S. in Information Technology</h4>
                            <p className="school">Lyceum of Alabang inc.</p>
                            <p className="year">3rd Year</p>
                        </div>
                    </div>

                    <div className="about-skills reveal" style={{ transitionDelay: '0.2s' }}>
                        {skills.map((skillGroup, index) => (
                            <div key={index} className="skill-group glass-panel">
                                <h4>{skillGroup.category}</h4>
                                <div className="skill-tags">
                                    {skillGroup.items.map((skill, i) => (
                                        <span key={i} className="skill-tag">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
