import { motion } from 'framer-motion';
import { Code, Database, Layout, Terminal } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-padding bg-white">
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'start' }}>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>About Me</h2>
                    <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem' }}>
                        I am currently a <strong>Second Year B.Tech</strong> student specializing in <strong>Artificial Intelligence and Data Science</strong> at
                        <strong> SRKR Engineering College</strong>. My academic journey is fueled by a desire to understand how data drives the modern world.
                    </p>
                    <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>
                        I combine strong theoretical foundations in AI with practical full-stack development skills.
                        My goal is to develop solutions that are not only technologically advanced but also impactful and user-friendly.
                    </p>

                    <div style={{ paddingLeft: '1.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                        <p style={{ fontStyle: 'italic', color: '#555' }}>
                            "Learning continuously to build a smarter future."
                        </p>
                    </div>
                </motion.div>

                {/* Skills Grid */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '1.5rem'
                    }}
                >
                    <SkillCard
                        icon={<Terminal size={24} />}
                        title="Java Full Stack"
                        desc="Java, OOPs, Enterprise Development"
                    />
                    <SkillCard
                        icon={<Code size={24} />}
                        title="MERN Stack"
                        desc="MongoDB, Express, React, Node.js"
                    />
                    <SkillCard
                        icon={<Layout size={24} />}
                        title="Web Technologies"
                        desc="HTML, CSS, JavaScript, Responsive Design"
                    />
                    <SkillCard
                        icon={<Database size={24} />}
                        title="Python & Data"
                        desc="Python, SQL, Database Management"
                    />
                </motion.div>
            </div>
        </section>
    );
};

const SkillCard = ({ icon, title, desc }) => (
    <div className="shadow-sm" style={{
        padding: '1.5rem',
        borderRadius: '8px',
        background: '#f8fafc',
        border: '1px solid #e2e8f0'
    }}>
        <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>{icon}</div>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>{desc}</p>
    </div>
);

export default About;
