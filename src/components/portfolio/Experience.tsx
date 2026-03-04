import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2 } from "lucide-react";

const experiences = [
  {
  role: "Java Developer",
    company: "Sanhar SGT",
    period: "02/2026 – present",
    type: "Full-time",
    current: true,
    highlights: [
      "Developed and maintained web applications using Java Spring Boot for backend services and React for dynamic, responsive user interfaces.",
      "Designed and implemented RESTful APIs ensuring seamless communication between frontend and backend systems.",
      "Collaborated in agile teams — sprint planning, code reviews, and bug resolution for optimal performance.",
    ],
    tech: ["Java", "Spring Boot", "React", "REST API", "Agile"],
  },
  {
    role: "Associate Software Engineer",
    company: "Orchasp Limited",
    period: "08/2024 – 02/2026",
    type: "Full-time",
    current: false,
    highlights: [
      "Developed and maintained web applications using Java Spring Boot for backend services and React for dynamic, responsive user interfaces.",
      "Designed and implemented RESTful APIs ensuring seamless communication between frontend and backend systems.",
      "Collaborated in agile teams — sprint planning, code reviews, and bug resolution for optimal performance.",
    ],
    tech: ["Java", "Spring Boot", "React", "REST API", "Agile"],
  },
  {
    role: "Java Full Stack Intern",
    company: "Orchasp Limited",
    period: "04/2024 – 08/2024",
    type: "Internship",
    current: false,
    highlights: [
      "Developed dynamic web applications using Java Spring Boot (backend) and Angular (frontend) ensuring seamless user experience.",
      "Designed and optimized MySQL databases for scalable data storage and retrieval.",
      "Contributed to design, development, and deployment of full-stack solutions in an Agile environment.",
    ],
    tech: ["Java", "Spring Boot", "Angular", "MySQL", "Agile"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-3 section-title">Experience</h2>
        <div className="w-16 h-0.5 bg-gradient-accent rounded-full mb-12" />
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent hidden md:block" />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative md:pl-16"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-6 w-5 h-5 rounded-full border-2 border-primary bg-background hidden md:flex items-center justify-center">
                <div className="w-2 h-2 rounded-full timeline-dot" />
              </div>

              <div className="glass-card rounded-2xl p-6 hover:scale-[1.01] transition-transform duration-300">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-mono border border-primary/25 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Building2 size={14} className="text-primary" />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="flex items-center gap-1.5 text-muted-foreground text-sm font-mono">
                      <Calendar size={13} className="text-primary" />
                      {exp.period}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2.5 mb-5">
                  {exp.highlights.map((point, j) => (
                    <li key={j} className="flex gap-3 text-muted-foreground text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="skill-badge">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
