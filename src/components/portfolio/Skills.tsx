import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend",
    icon: "⚙️",
    skills: ["Java", "Spring Boot", "REST APIs", "Microservices", "JWT Auth", "Hibernate"],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: ["React", "Angular", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
  {
    title: "Database",
    icon: "🗄️",
    skills: ["MySQL", "Oracle", "SQL", "AWS RDS"],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: ["AWS EC2", "AWS S3", "AWS RDS", "Git", "GitHub", "Tomcat"],
  },
  {
    title: "Tools & IDEs",
    icon: "🛠️",
    skills: ["Spring Tool Suite", "IntelliJ IDEA", "Eclipse", "VS Code", "Postman", "Figma"],
  },
  {
    title: "Soft Skills",
    icon: "💡",
    skills: ["Time Management", "Team Work", "Adaptability", "Communication", "Problem Solving"],
  },
];

const coreSkills = [
  { name: "Java / Spring Boot", level: 88 },
  { name: "React", level: 82 },
  { name: "Angular", level: 75 },
  { name: "MySQL / Databases", level: 80 },
  { name: "REST API Design", level: 85 },
  { name: "AWS Cloud", level: 65 },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-foreground/80 text-sm font-medium font-mono">{name}</span>
        <span className="text-primary text-xs font-mono font-bold">{level}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 section-title">Technical Skills</h2>
          <div className="w-16 h-0.5 bg-gradient-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Proficiency bars */}
          <div>
            <h3 className="text-foreground font-semibold mb-6 text-lg">Proficiency</h3>
            <div className="space-y-5">
              {coreSkills.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.1} />
              ))}
            </div>
          </div>

          {/* Category grid */}
          <div>
            <h3 className="text-foreground font-semibold mb-6 text-lg">Technologies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategories.map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-foreground font-semibold text-sm">{cat.title}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="skill-badge text-xs">{skill}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certificate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 glass-card rounded-xl p-5 flex items-center gap-4"
        >
          <div className="text-3xl">🎓</div>
          <div>
            <div className="text-foreground font-bold">Full Stack JAVA Certificate</div>
            <div className="text-muted-foreground text-sm mt-0.5">Naresh Institute of Technologies, Hyderabad</div>
          </div>
          <div className="ml-auto">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
              Certified
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
