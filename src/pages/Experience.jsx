import { motion } from 'framer-motion';
import './Experience.css';

const experiences = [
    {
        role: "Software Engineer",
        company: "DriverAI",
        period: "Nov 2026 – Present",
        location: "Remote, US",
        responsibilities: [
            "Help modernize the cloud-native backend to improve API performance, reliability, and maintainability across distributed applications."
        ],
        skills: ["Backend Development", "Distributed Systems"]
    },
    {
        role: "Software Engineer",
        company: "Sefcom Labs – Arizona State University",
        period: "Jun 2026 – Nov 2026",
        location: "Remote, US",
        responsibilities: [
            "Built a security investigation system in Python and LangGraph with specialized agents for log retrieval, threat analysis, and event correlation.",
            "Developed FastAPI endpoints to submit logs, trigger investigations, and retrieve evidence for human review and approval."
        ],
        skills: ["Python", "LangGraph", "FastAPI"]
    },
    {
        role: "Software Engineer Intern",
        company: "Superstars",
        period: "May 2025 – Aug 2025",
        location: "Remote, US",
        responsibilities: [
            "Reduced heap memory usage by 45% in video-heavy Flutter components by profiling allocations with Dart DevTools and refactoring the widget tree.",
            "Combined polling across 10+ REST endpoints into one notification stream, reducing latency from 500 ms to 300 ms.",
            "Implemented BLoC and MVVM across 20+ screens, cutting redundant widget rebuilds by 30% and eliminating UI state bugs."
        ],
        skills: ["Flutter", "Dart", "BLoC", "MVVM"]
    },
    {
        role: "Software Engineer Intern",
        company: "ZS Associates",
        period: "Jan 2024 – Jul 2024",
        location: "Gurugram, India",
        award: "Dashing Debut Award, April 2024",
        responsibilities: [
            "Built a Python pipeline on AWS ECS, SQS, and S3 to process 70+ pharmaceutical datasets in parallel and load 10M+ records into Snowflake daily.",
            "Added automated retries, idempotent batch execution, and schema validation so jobs could recover from failures without duplicating records.",
            "Reduced Snowflake query time from 25 minutes to 5 by optimizing SQL joins and removing redundant transformations."
        ],
        skills: ["Python", "AWS ECS", "SQS", "S3", "Snowflake", "SQL"]
    }
];

export default function Experience() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container"
            style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '3rem' }}
        >
            <h1>Professional Experience</h1>

            <div className="timeline-container">
                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        className="timeline-item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <div className="timeline-marker">
                            <div className="timeline-dot"></div>
                            <div className="timeline-line"></div>
                        </div>

                        <div className="experience-card">
                            <div className="exp-header">
                                <div className="exp-title-group">
                                    <h3>{exp.role}</h3>
                                    <p className="exp-company">{exp.company}</p>
                                </div>
                                <div className="exp-badges">
                                    {exp.award && <span className="exp-badge award">Award</span>}
                                </div>
                            </div>

                            <div className="exp-meta">
                                <span>📅 {exp.period}</span>
                                <span>📍 {exp.location}</span>
                            </div>

                            {exp.award && (
                                <div style={{
                                    padding: '0.8rem 1.2rem',
                                    background: 'linear-gradient(135deg, rgba(250, 204, 21, 0.15), rgba(251, 191, 36, 0.08))',
                                    border: '1px solid rgba(250, 204, 21, 0.3)',
                                    borderRadius: '12px',
                                    color: '#fbbf24',
                                    fontSize: '0.95rem',
                                    fontWeight: 600,
                                    marginBottom: '1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    ⭐ {exp.award}
                                </div>
                            )}

                            <div className="exp-responsibilities">
                                <h4>Key Achievements</h4>
                                <div className="responsibilities-grid">
                                    {exp.responsibilities.map((resp, i) => (
                                        <div key={i} className="responsibility-item">
                                            <p>{resp}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="exp-skills">
                                {exp.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
