import React from "react";
import { motion } from "framer-motion";

// Content mirrors /public/resume.pdf. When the resume changes, update both.
const HEADLINE = "Aspiring Software Engineer · Full-Stack & Backend Development";

const SUMMARY =
  "Third-year B.Tech student at NIT Hamirpur seeking a Software Engineering internship. " +
  "Builds and deploys full-stack and backend systems with TypeScript, Node.js, React and MongoDB, " +
  "focused on concurrency-safe data handling, secure REST APIs and automated testing. " +
  "Strong C++ and data structures & algorithms foundation (800+ problems solved).";

const EDUCATION = [
  {
    title: "National Institute of Technology, Hamirpur",
    place: "Hamirpur, India",
    detail: "B.Tech in Electronics and Communication Engineering · CGPA: 7.34",
    when: "2024 – 2028 (Expected)",
  },
  {
    title: "S.G.R. Public School (CBSE)",
    place: "Sikar, Rajasthan",
    detail: "Class XII — 77.2% | Class X — 92.8%",
    when: "2021 – 2023",
  },
];

const EXPERIENCE = [
  {
    title: "Zaalima Development Pvt. Ltd.",
    place: "Udaipur, Rajasthan",
    detail: "Web Development Intern · MERN Stack",
    when: "Mar 2026 – May 2026",
    points: [
      "Designed, built and tested Node.js REST endpoints with schema validation and centralized error middleware.",
      "Built 15+ reusable React components with Tailwind CSS, reducing render latency on user-facing views by 25%.",
      "Refactored client state into a centralized Redux Toolkit store, cutting redundant API calls by 30%.",
    ],
  },
];

const PROJECTS = [
  {
    title: "InterviewIQ – AI Mock Interview Platform",
    when: "2026",
    detail: "TypeScript, React.js, Node.js, Express.js, MongoDB, OpenAI API, Google Cloud Run, Playwright",
    live: "https://interview-iq-woad-eight.vercel.app",
    code: "https://github.com/AnkitBhukarr/interview-iq",
    points: [
      "Built an AI mock-interview platform with role-specific questions, follow-ups, rubric-based feedback and a 108-question practice mode.",
      "Designed a fault-tolerant answer pipeline with idempotent submissions, a MongoDB-backed retry worker and lease-token fencing.",
      "Built a coding lab that runs JS, TS, Python, Java, C++ and SQL solutions against hidden tests in a sandboxed runner.",
      "Wrote 25 API and 9 Playwright browser tests (retries, concurrency, auth, restart recovery) run in GitHub Actions CI.",
    ],
  },
  {
    title: "CampusCart – Multi-Shop Campus Marketplace",
    when: "2026",
    detail: "Node.js, Express.js, MongoDB, React.js, Google Cloud",
    code: "https://github.com/AnkitBhukarr/campuscart",
    points: [
      "Built and deployed a campus marketplace on Google Cloud with 4 role-based portals and API-enforced permissions.",
      "Engineered atomic stock reservations, idempotent checkout retries and crash recovery safe across multiple backend processes.",
      "Wrote integration and regression tests for permissions, order isolation, stock contention, duplicate checkout and rollback.",
      "Restricted signup to verified @nith.ac.in emails with 6-digit email OTPs; scripted idempotent imports of 166 menu items.",
    ],
  },
  {
    title: "CareerForge Pro – AI-Powered ATS Resume Platform",
    when: "2026",
    detail: "Node.js, Express.js, React.js, Redux Toolkit, MongoDB, Gemini API, Stripe, Puppeteer",
    live: "https://ats-proof-resume-generator.vercel.app",
    code: "https://github.com/AnkitBhukarr/ATS-Proof-Resume-Generator",
    points: [
      "Built AI-powered job-description analysis and ATS scoring with the Gemini API, with PDF resume export via Puppeteer.",
      "Integrated Stripe payments with webhook signature verification to reject forged or tampered payment events.",
    ],
  },
];

const SKILLS = {
  Languages: ["C++", "Python", "TypeScript", "JavaScript", "C", "SQL"],
  "Backend & Databases": ["Node.js", "Express.js", "REST APIs", "MongoDB", "PostgreSQL (Supabase)", "JWT Authentication"],
  Frontend: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS"],
  "Cloud & Tools": ["Git", "GitHub Actions", "Docker", "Google Cloud Run", "Vercel", "OpenAI & Gemini APIs"],
  "CS Fundamentals": ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks", "Concurrency"],
  Testing: ["Integration & Regression Testing", "Playwright", "Debugging"],
};

const ACHIEVEMENTS = [
  { label: "Problem Solving", text: "800+ DSA problems solved across LeetCode, GeeksforGeeks and Coding Ninjas." },
  {
    label: "Competitive Programming",
    text: "LeetCode contest rating 1524; solved 3/4 problems in Weekly Contest 525 (rank 4,500).",
  },
  {
    label: "Leadership",
    text: "Active Member, National Service Scheme (NSS), NIT Hamirpur (2025 – Present); building the unit's new ",
    link: { href: "https://nss-nith.vercel.app", label: "website" },
    after: " (Next.js, TypeScript).",
  },
];

const PROFILES = [
  { name: "🏆 Codeforces", link: "https://codeforces.com/profile/ankitbhukar1234" },
  { name: "🏆 LeetCode", link: "https://leetcode.com/u/ankitbhukar/" },
  { name: "🏆 GFG", link: "https://www.geeksforgeeks.org/profile/ankitbhukar" },
  { name: "💻 GitHub", link: "https://github.com/AnkitBhukarr" },
  { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/ankit-bhukar-4525ab324/" },
];

const ACCENT = "#00b4ff";

const boxStyle = {
  marginTop: 32,
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  padding: "20px 24px",
  background: "rgba(255,255,255,0.03)",
};

const headingStyle = { fontSize: 20, color: ACCENT, marginBottom: 12 };

const linkStyle = { color: ACCENT, fontSize: 13, textDecoration: "none" };

function Section({ title, delay, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={boxStyle}
    >
      <h4 style={headingStyle}>{title}</h4>
      {children}
    </motion.div>
  );
}

// One resume entry: bold title with place/year on the right, an italic
// detail line with optional links on the right, then bullet points.
function Entry({ item, first }) {
  const right = (text) => <span style={{ color: "#aaa", fontSize: 14, whiteSpace: "nowrap" }}>{text}</span>;
  return (
    <div style={{ marginTop: first ? 0 : 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2px 16px" }}>
        <strong style={{ color: "#fff" }}>{item.title}</strong>
        {right(item.place || item.when)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2px 16px" }}>
        <em style={{ color: "#bbb", fontSize: 14 }}>{item.detail}</em>
        {item.live || item.code ? (
          <span style={{ display: "flex", gap: 12 }}>
            {item.live && (
              <a href={item.live} target="_blank" rel="noreferrer" style={linkStyle}>
                Live ↗
              </a>
            )}
            {item.code && (
              <a href={item.code} target="_blank" rel="noreferrer" style={linkStyle}>
                GitHub ↗
              </a>
            )}
          </span>
        ) : (
          item.place && right(item.when)
        )}
      </div>
      {item.points && (
        <ul style={{ margin: "8px 0 0", paddingLeft: 20, color: "#ccc", fontSize: 14, lineHeight: 1.7 }}>
          {item.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Resume() {
  return (
    <section className="container" style={{ padding: "60px 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "40px 30px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.1)",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: 28, color: ACCENT, marginBottom: 12 }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ color: "#aaa", marginBottom: 25 }}
        >
          A quick glance at my journey.
        </motion.p>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "24px 20px",
            borderRadius: 12,
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: ACCENT, marginBottom: 4 }}>👨‍💻 ANKIT BHUKAR</h3>
            <p style={{ marginTop: 10, fontSize: 15, color: "#ccc" }}>{HEADLINE}</p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#ccc" }}>
              3rd Year B.Tech — Electronics and Communication Engineering | NIT Hamirpur
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>📍 Sikar, Rajasthan</p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              ✉️ ankitbhukar815@gmail.com | 📞 +91 7378026296
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              background: "linear-gradient(135deg, #00b4ff44, #0b0b0b)",
              borderRadius: 12,
              padding: "14px 20px",
              border: "1px solid rgba(255,255,255,0.1)",
              maxWidth: 560,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: ACCENT }}>Professional Summary:</strong>
            <p style={{ marginTop: 6, color: "#ccc" }}>{SUMMARY}</p>
          </motion.div>
        </motion.div>

        <Section title="🎓 Education" delay={0.5}>
          {EDUCATION.map((e, i) => (
            <Entry key={e.title} item={e} first={i === 0} />
          ))}
        </Section>

        <Section title="🧑‍💼 Experience" delay={0.6}>
          {EXPERIENCE.map((e, i) => (
            <Entry key={e.title} item={e} first={i === 0} />
          ))}
        </Section>

        <Section title="💼 Projects" delay={0.7}>
          {PROJECTS.map((p, i) => (
            <Entry key={p.title} item={p} first={i === 0} />
          ))}
        </Section>

        <Section title="⚙️ Technical Skills" delay={0.8}>
          {Object.entries(SKILLS).map(([group, skills]) => (
            <div
              key={group}
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 10 }}
            >
              <strong style={{ color: "#fff", fontSize: 14, minWidth: 170 }}>{group}:</strong>
              {skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(0,180,255,0.3)" }}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    padding: "6px 12px",
                    borderRadius: 8,
                    fontSize: 13,
                    color: "#ccc",
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          ))}
        </Section>

        <Section title="🏅 Achievements & Activities" delay={0.9}>
          <ul style={{ margin: 0, paddingLeft: 20, color: "#ccc", fontSize: 14, lineHeight: 1.8 }}>
            {ACHIEVEMENTS.map((a) => (
              <li key={a.label}>
                <strong style={{ color: "#fff" }}>{a.label}:</strong> {a.text}
                {a.link && (
                  <a href={a.link.href} target="_blank" rel="noreferrer" style={{ color: ACCENT }}>
                    {a.link.label}
                  </a>
                )}
                {a.after}
              </li>
            ))}
          </ul>
        </Section>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 30,
            marginTop: 40,
          }}
        >
          {PROFILES.map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, color: ACCENT }}
              style={{
                color: "#ccc",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
              }}
            >
              {site.name}
            </motion.a>
          ))}
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            marginTop: 50,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <iframe
            src="/resume.pdf"
            title="Ankit Bhukar Resume"
            style={{
              width: "100%",
              height: "650px",
              border: "none",
              background: "#111",
            }}
          />
        </motion.div>

        {/* Download Button */}
        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "inline-block",
            marginTop: 20,
            background: ACCENT,
            color: "#fff",
            padding: "10px 22px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 500,
            letterSpacing: 0.3,
          }}
        >
          ⬇️ Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
}
