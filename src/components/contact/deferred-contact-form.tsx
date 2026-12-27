import { useEffect, useRef, useState, type ComponentType } from "react";
import { site } from "@/config/site";

// Fetch validation/form code shortly before the contact section is reached.
export function DeferredContactForm() {
  const container = useRef<HTMLDivElement>(null);
  const [Form, setForm] = useState<ComponentType | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let requested = false;
    const load = () => {
      if (requested) return;
      requested = true;
      void import("./contact-form")
        .then(({ ContactForm }) => {
          if (!cancelled) setForm(() => ContactForm);
        })
        .catch(() => {
          if (!cancelled) setFailed(true);
        });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          load();
          observer.disconnect();
        }
      },
      { rootMargin: "800px" },
    );
    if (container.current) observer.observe(container.current);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={container}
      className={`contact-form-slot${Form ? " contact-form-ready" : ""}`}
    >
      {Form ? (
        <Form />
      ) : (
        <div className="contact-form-placeholder" role="status">
          {failed ? (
            <p>
              The form couldn’t load. Please{" "}
              <a href={`mailto:${site.email}`}>email me directly</a>.
            </p>
          ) : (
            <p>Loading enquiry form…</p>
          )}
        </div>
      )}
    </div>
  );
}
