import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <header
            id="home"
            style={{
                paddingTop: '120px',
                paddingBottom: '100px',
                backgroundColor: 'var(--bg-body)',
                borderBottom: '1px solid var(--border-subtle)'
            }}
        >
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <span style={{
                        display: 'inline-block',
                        padding: '6px 12px',
                        backgroundColor: 'var(--accent-light)',
                        color: 'var(--accent-color)',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        marginBottom: '1.5rem',
                        letterSpacing: '0.5px'
                    }}>
                        AI & Data Science Student
                    </span>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)', /* Responsive font size */
                        marginBottom: '1.5rem',
                        maxWidth: '800px',
                        color: 'var(--primary-color)'
                    }}>
                        Hello, I'm <br />
                        <span style={{ color: 'var(--accent-color)', whiteSpace: 'nowrap' }}>Lokam Ganesh</span>
                    </h1>
                    <h2 style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                        marginBottom: '1.5rem',
                        fontWeight: '400',
                        color: 'var(--text-body)'
                    }}>
                        Explaining the world through <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Data & Intelligence</span>.
                    </h2>

                    <p style={{
                        fontSize: '1.2rem',
                        maxWidth: '650px',
                        marginBottom: '2.5rem',
                        color: 'var(--text-body)'
                    }}>
                        I am a B.Tech undergraduate at SRKR Engineering College, passionate about building intelligent systems and scalable web applications.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                        </a>
                        <a href="#about" className="btn btn-outline">
                            More About Me
                        </a>
                    </div>
                </motion.div>
            </div>
        </header>
    );
};

export default Hero;
