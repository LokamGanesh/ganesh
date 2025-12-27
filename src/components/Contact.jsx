import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding bg-white" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <div className="container" style={{ textAlign: 'center', maxWidth: '700px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        background: '#f8fafc',
                        padding: '4rem',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0'
                    }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Ready to Collaborate?</h2>
                    <p style={{ color: 'var(--text-body)', fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                        Whether you have a question, a project idea, or just want to discuss the latest in AI, I'd love to hear from you.
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a
                            href="mailto:ganeshlokam3@gmail.com"
                            className="btn btn-primary"
                            style={{
                                fontSize: '1.1rem',
                                padding: '1rem 2.5rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                borderRadius: '50px'
                            }}
                        >
                            <Mail size={20} />
                            Send an Email
                        </a>
                        <a
                            href="https://github.com/LokamGanesh"
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline"
                            style={{
                                fontSize: '1.1rem',
                                padding: '1rem 2.5rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                borderRadius: '50px',
                                background: 'white'
                            }}
                        >
                            GitHub Profile
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
