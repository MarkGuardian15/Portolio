import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <a href="#" className="logo">
                            Rymark<span className="gradient-text">Portfolio</span>
                        </a>
                        <p className="footer-tagline">Building the digital future, one line of code at a time.</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-links-group">
                            <h4>Navigation</h4>
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#about">About</a></li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>
                        </div>

                        <div className="footer-links-group">
                            <h4>Socials</h4>
                            <ul>
                                <li><a href="#" target="_blank" rel="noreferrer">GitHub</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Rymark Guardian. All rights reserved.</p>
                    <p>Designed code with ❤️</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
