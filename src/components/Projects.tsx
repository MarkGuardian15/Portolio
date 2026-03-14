import './Projects.css';

const Projects = () => {
    const projectList = [
        {
            title: "AI Chat Assistant",
            description: "A full-stack chat application utilizing OpenAI's API. Built with React and Node.js, featuring real-time responses and conversation history storage.",
            tags: ["React", "Express", "MongoDB", "OpenAI"],
            github: "#",
            demo: "#"
        },
        {
            title: "Student Expense Tracker",
            description: "A personal finance dashboard tailored for college students to track dining, textbooks, and housing expenses. Includes charts and budgeting tools.",
            tags: ["TypeScript", "Next.js", "Tailwind CSS"],
            github: "#",
            demo: "#"
        },
        {
            title: "Algorithm Visualizer",
            description: "An interactive web app that visualizes sorting and pathfinding algorithms step-by-step. Helps university students understand complex algorithms visually.",
            tags: ["JavaScript", "HTML5 Canvas", "CSS3"],
            github: "#",
            demo: "#"
        }
    ];

    return (
        <section id="projects" className="projects section">
            <div className="glow-bg" style={{ right: '0', top: '20%', left: 'auto' }}></div>
            <div className="container">
                <h2 className="section-title reveal">
                    Featured <span>Projects</span>
                </h2>

                <div className="projects-grid">
                    {projectList.map((project, index) => (
                        <div
                            key={index}
                            className="project-card glass-panel reveal"
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className="project-content">
                                <div className="project-header">
                                    <div className="folder-icon">📁</div>
                                    <div className="project-links">
                                        <a href={project.github} className="icon-link" aria-label="GitHub">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                        </a>
                                        <a href={project.demo} className="icon-link" aria-label="Live Demo">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                        </a>
                                    </div>
                                </div>

                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                            </div>

                            <div className="project-footer">
                                <div className="project-tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="project-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="view-more-container reveal">
                    <a href="#" className="btn btn-secondary glass-panel">View More on GitHub</a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
