import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { profile } from "@/content/profile";
import { resume } from "@/content/resume";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/shared/social-links";
import { EngineeringVisual } from "@/components/home/engineering-visual";
import { Reveal } from "@/components/shared/reveal";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Reveal className="hero-copy">
        <div className="location-label">
          <MapPin size={14} aria-hidden="true" />
          Based in {site.shortLocation}
        </div>
        <p className="hero-intro">{profile.introduction}</p>
        <h1 id="hero-title">
          Full-Stack
          <br />
          <span className="muted">Software Engineer</span>
          <span className="accent">.</span>
        </h1>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <Button asChild>
            <a href="#projects">
              View my work
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={resume.path} download>
              Download resume
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </Button>
        </div>
        <SocialLinks />
      </Reveal>
      <EngineeringVisual />
    </section>
  );
}
