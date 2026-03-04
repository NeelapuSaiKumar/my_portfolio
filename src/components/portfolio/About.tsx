import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2, Target } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "1+", icon: Briefcase },
  { label: "Projects Built", value: "5+", icon: Code2 },
  { label: "Technologies", value: "15+", icon: Target },
  { label: "Degree", value: "B.Tech", icon: GraduationCap },
];

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Bomma Institute of Technology and Science",
    location: "Khammam",
    year: "2018 – 2022",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Saahithi Junior College",
    location: "Yellandu",
    year: "2016 – 2018",
  },
  {
    degree: "Matriculation (SSC)",
    institution: "Priyadarshini High School",
    location: "Yellandu",
    year: "2016",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-3 section-title">About Me</h2>
        <div className="w-16 h-0.5 bg-gradient-accent rounded-full mb-12" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-5"
        >
          <p className="text-foreground/80 text-lg leading-relaxed">
            I'm a passionate{" "}
            <span className="text-primary font-semibold">Associate Software Engineer</span> at{" "}
            <span className="text-primary font-semibold">Orchasp Limited</span>, specializing in
            building high-performance web applications with modern technologies.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My expertise spans{" "}
            <span className="text-foreground font-medium">Java Spring Boot</span> for backend
            microservices and <span className="text-foreground font-medium">React & Angular</span> for
            dynamic frontends. I thrive in agile environments and love solving complex engineering
            challenges.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I've contributed to real-world healthcare and document management platforms, integrating
            payment systems, JWT authentication, and cloud infrastructure like AWS EC2, S3, and RDS.
          </p>

          {/* Quote */}
          <div className="glass-card rounded-xl p-5 border-l-2 border-primary mt-6">
            <p className="text-foreground/70 italic font-mono text-sm">
              "To secure a challenging position and fully utilize my skills while making a significant
              contribution to the success of the organization."
            </p>
          </div>
        </motion.div>

        {/* Stats + Education */}
        <div className="space-y-6">
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map(({ label, value, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="glass-card rounded-xl p-4 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon size={20} className="text-primary" />
                </div>
                <div className="text-2xl font-bold text-gradient">{value}</div>
                <div className="text-xs text-muted-foreground mt-1 font-mono">{label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-foreground font-bold mb-4 flex items-center gap-2">
              <GraduationCap size={18} className="text-primary" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1.5 w-2 h-2 rounded-full timeline-dot flex-shrink-0" />
                  <div>
                    <div className="text-foreground font-semibold text-sm">{edu.degree}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{edu.institution} • {edu.location}</div>
                    <div className="text-primary text-xs font-mono mt-0.5">{edu.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
