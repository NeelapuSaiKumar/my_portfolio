import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "skumarneelapu@gmail.com",
    href: "mailto:skumarneelapu@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7093309474",
    href: "tel:+917093309474",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hyderabad, Telangana, India",
    href: "https://maps.google.com/?q=Hyderabad+Telangana+India",
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    value: "NeelapuSaiKumar",
    href: "https://github.com/NeelapuSaiKumar",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "saikumar-neelapu",
    href: "https://www.linkedin.com/in/saikumar-neelapu-9ba5b4273",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 section-title">Get In Touch</h2>
          <div className="w-16 h-0.5 bg-gradient-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Let's Work Together</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm currently open to new opportunities and collaborations. Whether you have a project
                in mind or just want to connect — feel free to reach out!
              </p>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  className="flex items-center gap-4 glass-card rounded-xl p-4 group hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest">{label}</div>
                    <div className="text-foreground font-medium text-sm">{value}</div>
                  </div>
                  <ExternalLink size={14} className="text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </div>

            {/* Social */}
            <div>
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-3">Find me on</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass-card text-muted-foreground hover:text-primary glow-border hover:border-primary/60 transition-all duration-300 text-sm font-medium"
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Quick message card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl p-7 space-y-5">
              <h3 className="text-foreground font-bold text-lg flex items-center gap-2">
                <Send size={18} className="text-primary" />
                Send a Message
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-1.5 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-1.5 block">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-1.5 block">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors resize-none"
                  />
                </div>
                <a
                  href="mailto:skumarneelapu@gmail.com"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-accent text-primary-foreground font-bold text-sm uppercase tracking-widest hover:shadow-button transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Send size={15} />
                  Send via Email
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
