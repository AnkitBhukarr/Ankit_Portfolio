import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

// `ss` (screenshot in /public), `live` and `code` are optional:
// a card without a screenshot shows a title placeholder, and missing links hide their button.
const PROJECTS = [
  {
    title: '🎙️ InterviewIQ',
    desc: 'An AI mock-interview platform with role-specific questions, follow-ups and rubric-based feedback, a 108-question practice mode, and a coding lab that runs JS, TS, Python, Java, C++ and SQL solutions against hidden tests in a sandbox.',
    ss: '/projects/interviewiq.jpg',
    tech: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'OpenAI API', 'Cloud Run', 'Playwright'],
    live: 'https://interview-iq-woad-eight.vercel.app',
    code: 'https://github.com/AnkitBhukarr/interview-iq'
  },
  {
    title: '🛒 CampusCart',
    desc: 'A multi-shop campus marketplace with 4 role-based portals, atomic stock reservations, idempotent checkout retries and crash recovery. Signup is limited to verified @nith.ac.in emails with OTP.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Google Cloud'],
    code: 'https://github.com/AnkitBhukarr/campuscart'
  },
  {
    title: '📄 CareerForge Pro',
    desc: 'An AI-powered ATS resume platform: job-description analysis and ATS scoring with the Gemini API, PDF export via Puppeteer, and Stripe payments with webhook signature verification.',
    ss: '/projects/careerforge.jpg',
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Stripe', 'Puppeteer'],
    live: 'https://ats-proof-resume-generator.vercel.app',
    code: 'https://github.com/AnkitBhukarr/ATS-Proof-Resume-Generator'
  },
  {
    title: 'E-Shop',
    desc: 'A full-stack e-commerce platform with user authentication, product management, and payment integration.',
    // ss: '/eshop.jpg',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    code: 'https://github.com/AnkitBhukarr/E-Commerce-Store'
  },
  {
    title: 'Wine-Quality-Predictor',
    desc: 'A machine learning model for predicting wine quality based on physicochemical properties.',
    // ss: '/wine-predictor.png',
    tech: ['Python', 'scikit-learn', 'Pandas', 'Matplotlib'],
  },
  {
    title: '💼 Portfolio Website',
    desc: 'A modern and responsive portfolio built with React and Framer Motion, showcasing projects, skills, and achievements with smooth animations and interactive UI.',
    ss: '/portfolio.jpg',
    tech: ['React', 'Framer Motion', 'Vite'],
    live: 'https://ankit-portfolio-iota-two.vercel.app',
    code: 'https://github.com/AnkitBhukarr/Ankit_Portfolio'
  },
  {
    title: 'NSS NITH',
    desc: 'A Website for the National Service Scheme (NSS) at NIT Hamirpur, providing information about events, activities, and volunteer opportunities.',
    ss: '/projects/nss-nith.jpg',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Auth.js'],
    live: 'https://nss-nith.vercel.app',
    code: 'https://github.com/AnkitBhukarr/NSS-NITH'
  },
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 30 }}>
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>
        <p className="text-gray-400 mb-10">
          A collection of my major works — blending research, AI innovation.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 16,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)'
              }}
            >
              <motion.div className="ss" whileHover={{ scale: 1.05 }} style={{ borderRadius: 12, overflow: 'hidden' }}>
                {p.ss ? (
                  <img
                    src={p.ss}
                    alt={p.title}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: 12
                    }}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={p.title}
                    style={{
                      width: '100%',
                      height: '200px',
                      boxSizing: 'border-box',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 20,
                      textAlign: 'center',
                      background: 'linear-gradient(135deg, rgba(14,165,233,0.18), rgba(8,145,178,0.04))',
                      border: '1px solid rgba(0,255,255,0.08)',
                      color: '#0ea5e9',
                      fontSize: 20,
                      fontWeight: 600,
                      wordBreak: 'break-word'
                    }}
                  >
                    {p.title.replace(/[_-]/g, ' ')}
                  </div>
                )}
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3 style={{ fontSize: 18, color: '#0ea5e9', marginBottom: 6 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#bbb', marginBottom: 8, lineHeight: 1.6 }}>{p.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  {p.code && (
                    <motion.a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'rgba(255,255,255,0.05)',
                        color: '#0ea5e9',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        border: '1px solid rgba(0,255,255,0.1)',
                        textDecoration: 'none'
                      }}
                    >
                      <Github size={14} /> Code
                    </motion.a>
                  )}
                  {p.live && (
                    <motion.a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'linear-gradient(90deg, #06b6d4, #0891b2)',
                        color: '#fff',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        textDecoration: 'none'
                      }}
                    >
                      <ExternalLink size={14} /> Live
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
