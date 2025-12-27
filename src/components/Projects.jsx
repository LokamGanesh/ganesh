import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, CheckCircle } from 'lucide-react';

const projects = [
    {
        title: "Tourism Platform",
        category: "Full Stack Development",
        description: "A comprehensive travel booking and management system featuring dynamic destination mapping and user itinerary planning.",
        longDescription: " This Full Stack Tourism Platform is designed to revolutionize how travelers plan their journeys. By integrating real-time data with a user-friendly interface, it allows for seamless destination discovery and itinerary planning. The system handles complex booking logic and provides users with a personalized travel dashboard.",
        features: ["Dynamic Destination Search", "Secure User Authentication", "Interactive Itinerary Planner", "Responsive Mobile Design"],
        tech: ["React", "Node.js", "Vercel Deployment"],
        link: "https://tourismm-two.vercel.app",
        repo: "https://github.com/LokamGanesh/tourism.git"
    },
    {
        title: "SportConnect MERN",
        category: "Community Platform",
        description: "A real-time sports community application built on the MERN stack facilitating player connection, event organization, and team management.",
        longDescription: "SportConnect addresses the need for organized local sports activities. It serves as a centralized hub where players can find teams, schedule matches, and communicate in real-time. The platform leverages MongoDB's flexibility to store complex player profiles and match histories.",
        features: ["Team Creation & Management", "Real-time Event Scheduling", "Player Profiles & Stats", "Integrated Chat System"],
        tech: ["MongoDB", "Express", "React", "Node.js"],
        link: "https://sportconnectmern.vercel.app",
        repo: "https://github.com/srinagadurga3455/SPORTCONNECT-mernstack.git"
    },
    {
        title: "Campus Companion",
        category: "Institutional Utility",
        description: "An integrated digital assistant for university students, streamlining campus navigation, schedule management, and resource access.",
        longDescription: "Campus Companion is an essential utility designed to bridge the gap between students and university resources. From finding the right lecture hall to keeping track of exam schedules, this application ensures students spend less time navigating logistics and more time focusing on their studies.",
        features: ["Interactive Campus Maps", "Personalized Class Schedule", "Event Notifications", "Resource Directory"],
        tech: ["React", "Responsive Design", "API Integration"],
        link: "https://campuscompanionn.vercel.app",
        repo: "https://github.com/LokamGanesh/campuscompanionn.git"
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="section-padding" style={{ backgroundColor: 'var(--bg-body)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 style={{ fontSize: '2.2rem', marginBottom: '3rem', textAlign: 'center' }}>My Projects</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                        {projects.map((project, index) => (
                            <div key={index} className="bg-white shadow-hover" style={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                border: '1px solid #f1f5f9',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.3s ease'
                            }}>
                                <div style={{ padding: '2rem', flexGrow: 1 }}>
                                    <div style={{
                                        display: 'inline-block',
                                        padding: '4px 10px',
                                        backgroundColor: 'var(--accent-light)',
                                        color: 'var(--accent-color)',
                                        fontSize: '0.75rem',
                                        fontWeight: '700',
                                        borderRadius: '4px',
                                        marginBottom: '1rem',
                                        textTransform: 'uppercase'
                                    }}>
                                        {project.category}
                                    </div>

                                    <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{project.title}</h3>
                                    <p style={{ color: 'var(--text-body)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                                        {project.description}
                                    </p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {project.tech.map(t => (
                                            <span key={t} style={{
                                                fontSize: '0.8rem',
                                                color: '#64748b',
                                                background: '#f1f5f9',
                                                padding: '4px 8px',
                                                borderRadius: '4px'
                                            }}>
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ padding: '1.5rem 2rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                                    <a href={project.repo} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: '600' }}>
                                        <Github size={18} /> Repository
                                    </a>
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '5px',
                                            fontSize: '0.9rem',
                                            fontWeight: '600',
                                            color: 'var(--accent-color)',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer'
                                        }}>
                                        Read More <ExternalLink size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 2000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px'
                    }}>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0, 0, 0, 0.4)',
                                backdropFilter: 'blur(4px)'
                            }}
                        />

                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            style={{
                                background: 'white',
                                borderRadius: '12px',
                                maxWidth: '700px',
                                width: '100%',
                                maxHeight: '90vh',
                                overflowY: 'auto',
                                position: 'relative',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                padding: '0',
                                zIndex: 2001
                            }}
                        >
                            <div style={{ padding: '2.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
                                    <div>
                                        <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>{selectedProject.title}</h3>
                                        <span style={{ fontSize: '1rem', color: 'var(--accent-color)', fontWeight: '600' }}>{selectedProject.category}</span>
                                    </div>
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '5px', borderRadius: '50%', color: '#64748b' }}
                                    >
                                        <X size={24} />
                                    </button>
                                </div>

                                <div style={{ overflowY: 'auto', paddingRight: '10px' }}>
                                    <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-body)', marginBottom: '2rem' }}>
                                        {selectedProject.longDescription}
                                    </p>

                                    <div style={{ marginBottom: '2.5rem' }}>
                                        <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Key Features</h4>
                                        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                                            {selectedProject.features.map((feature, i) => (
                                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem' }}>
                                                    <CheckCircle size={16} color="var(--accent-color)" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div style={{
                                    borderTop: '1px solid #e2e8f0',
                                    paddingTop: '2rem',
                                    marginTop: 'auto',
                                    display: 'flex',
                                    gap: '1rem',
                                    justifyContent: 'flex-end'
                                }}>
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        style={{
                                            padding: '10px 24px',
                                            borderRadius: '6px',
                                            border: '1px solid #e2e8f0',
                                            background: 'white',
                                            cursor: 'pointer',
                                            fontWeight: '600'
                                        }}
                                    >
                                        Close
                                    </button>
                                    <a
                                        href={selectedProject.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        Visit Website <ExternalLink size={18} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
