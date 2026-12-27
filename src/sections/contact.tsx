import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { DeferredContactForm } from "@/components/contact/deferred-contact-form";
import { Reveal } from "@/components/shared/reveal";

export function Contact() {
  return (
    <section
      className="section contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <Reveal>
        <SectionHeading
          id="contact-title"
          eyebrow="04 / Contact"
          title="Let’s build what comes next."
          description="Have an engineering opportunity or a web product in mind? Share a little context, and let’s talk."
        />
      </Reveal>
      <div className="contact-layout">
        <Reveal>
          <aside
            className="contact-information"
            aria-label="Professional contact details"
          >
            <h3>Let’s connect.</h3>
            <p>
              Email is a good place to start. You can also find me on LinkedIn
              and GitHub.
            </p>
            <a className="contact-detail" href={`mailto:${site.email}`}>
              <Mail size={19} aria-hidden="true" />
              <span>
                <span className="small-label">EMAIL</span>
                <strong>{site.email}</strong>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="contact-detail"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={19} aria-hidden="true" />
              <span>
                <span className="small-label">LINKEDIN</span>
                <strong>{site.name}</strong>
                <span className="sr-only"> (opens in new tab)</span>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="contact-detail"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={19} aria-hidden="true" />
              <span>
                <span className="small-label">GITHUB</span>
                <strong>@manishmny</strong>
                <span className="sr-only"> (opens in new tab)</span>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="contact-detail">
              <MapPin size={19} aria-hidden="true" />
              <span>
                <span className="small-label">LOCATION</span>
                <strong>{site.location}</strong>
              </span>
            </div>
          </aside>
        </Reveal>
        <Reveal>
          <div className="contact-form-panel">
            <h3>Send a message.</h3>
            <DeferredContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
