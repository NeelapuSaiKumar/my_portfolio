import { motion } from "framer-motion";
import { ExternalLink, Github, Shield, FileBox, Heart } from "lucide-react";

const projects = [
  {
    title: "Indusayush",
    subtitle: "Healthcare Management System",
    description:
      "A full-stack healthcare management system with role-based access for Admin and Member roles. Features secure JWT authentication, organization and vendor management, and Razorpay payment integration for seamless healthcare operations.",
    icon: Heart,
    color: "from-rose-500/20 to-pink-500/10",
    border: "border-rose-500/20",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    liveUrl: "https://indusayush.in/",
    features: [
      "JWT Authentication & Role-based access",
      "Organization & Vendor management",
      "Razorpay payment integration",
      "Admin & Member dashboards",
    ],
    tech: ["Spring Boot", "React", "MySQL", "JWT", "Razorpay"],
  },
  {
    title: "Indus Digi Locker",
    subtitle: "Cloud Document Storage Platform",
    description:
      "A secure cloud-based document storage and retrieval system. Developed efficient Java backend services ensuring data integrity and high performance, with an enhanced Angular frontend for intuitive user experience.",
    icon: FileBox,
    color: "from-cyan-500/20 to-teal-500/10",
    border: "border-cyan-500/20",
    iconBg: "bg-cyan-500/15",
    iconColor: "text-cyan-400",
    liveUrl: "https://indusdigilocker.in/",
    features: [
      "Secure document upload & retrieval",
      "High-performance Java backend",
      "Dynamic Angular UI",
      "Cloud storage integration",
    ],
    tech: ["Java", "Angular", "Cloud Storage", "REST API"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-card/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 section-title">Projects</h2>
          <div className="w-16 h-0.5 bg-gradient-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`glass-card rounded-2xl overflow-hidden group hover:scale-[1.02] transition-all duration-300 border ${project.border}`}
              >
                {/* Card gradient top */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${project.color.replace('/20', '').replace('/10', '')}`} />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl ${project.iconBg} flex items-center justify-center`}>
                        <Icon size={22} className={project.iconColor} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                        <p className="text-muted-foreground text-xs font-mono">{project.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Live site"
                      >
                        <ExternalLink size={15} />
                      </a>
                      <a
                        href="https://github.com/NeelapuSaiKumar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={15} />
                      </a>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <div className="mb-5">
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-2">
                      Key Features
                    </p>
                    <ul className="space-y-1.5">
                      {project.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-foreground/75 text-sm">
                          <Shield size={12} className={project.iconColor} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                    {project.tech.map((t) => (
                      <span key={t} className="skill-badge text-xs">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/NeelapuSaiKumar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 rounded-full glass-card glow-border text-primary font-semibold hover:bg-primary/10 transition-all duration-300 group"
          >
            <Github size={18} />
            <span>Explore More on GitHub</span>
            <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
