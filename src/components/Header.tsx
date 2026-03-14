import './Header.css';

const Header = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="header glass-panel">
            <div className="header-container container">
                <a href="#" className="logo">
                    Rymark<span className="gradient-text">Portfolio</span>
                </a>

                <nav className="nav-links">
                    <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
                    <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
                    <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
