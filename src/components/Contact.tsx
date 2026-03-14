import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="contact-content">
                    <div className="contact-info reveal">
                        <h3>Let's talk about everything!</h3>
                        <p>
                            I'm currently looking for new opportunities, mainly internships or junior roles.
                            Whether you have a question, a project idea, or just want to say hi, I'll try my best
                            to get back to you!
                        </p>

                        <div className="contact-methods">
                            <a href="mailto:rymark.guardian@example.com" className="contact-method glass-panel">
                                <div className="method-icon">✉️</div>
                                <div>
                                    <h4>Email</h4>
                                    <p>rymark.guardian@example.com</p>
                                </div>
                            </a>

                            <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-method glass-panel">
                                <div className="method-icon">💻</div>
                                <div>
                                    <h4>GitHub</h4>
                                    <p>Check out my code</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
