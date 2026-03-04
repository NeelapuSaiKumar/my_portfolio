import { Github, Linkedin, Mail, Code2, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center">
              <Code2 size={16} className="text-primary-foreground" />
            </div>
            <div>
              <div className="font-bold text-foreground">Neelapu Sai Kumar</div>
              <div className="text-xs text-muted-foreground font-mono">Full Stack Developer</div>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {["About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex gap-3">
            {[
              { icon: Github, href: "https://github.com/NeelapuSaiKumar" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/saikumar-neelapu-9ba5b4273" },
              { icon: Mail, href: "mailto:skumarneelapu@gmail.com" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground font-mono flex items-center justify-center gap-1">
          <span>© 2026 Neelapu Sai Kumar portfolio</span>
          {/* <Heart size={12} className="text-rose-400 mx-0.5" />
          <span>using React & Framer Motion</span> */}
        </div>
      </div>
    </footer>
  );
}
