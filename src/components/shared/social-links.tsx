import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
export function SocialLinks() {
  return (
    <div className="social-links">
      <a href={site.github} target="_blank" rel="noopener noreferrer">
        <Github size={16} aria-hidden="true" />
        GitHub
        <ArrowUpRight size={13} aria-hidden="true" />
        <span className="sr-only"> (opens in new tab)</span>
      </a>
      <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
        <Linkedin size={16} aria-hidden="true" />
        LinkedIn
        <ArrowUpRight size={13} aria-hidden="true" />
        <span className="sr-only"> (opens in new tab)</span>
      </a>
      <a href={`mailto:${site.email}`}>
        <Mail size={16} aria-hidden="true" />
        Email
      </a>
    </div>
  );
}
