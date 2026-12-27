import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactValues } from "@/schemas/contact.schema";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/config/site";
import { getFormspreeEndpoint, submitEnquiry } from "@/lib/enquiry";

export function ContactForm() {
  const endpoint = getFormspreeEndpoint();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const inFlight = useRef(false);
  const successTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (successTimer.current) window.clearTimeout(successTimer.current);
    };
  }, []);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      _gotcha: "",
    },
  });

  async function submit(data: ContactValues) {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("idle");
    try {
      await submitEnquiry(data, endpoint);
      setStatus("success");
      toast.success("Message sent. I’ll get back to you by email.");
      reset();
      if (successTimer.current) window.clearTimeout(successTimer.current);
      successTimer.current = window.setTimeout(() => {
        setStatus("idle");
        successTimer.current = null;
      }, 5000);
    } catch {
      setStatus("error");
      toast.error(
        "Message could not be submitted. You can retry or email me directly.",
      );
    } finally {
      inFlight.current = false;
    }
  }

  if (!endpoint)
    return (
      <div className="contact-unavailable" role="status">
        <MailFallback />
      </div>
    );

  return (
    <form
      className="contact-form"
      name="contact"
      method="POST"
      action={endpoint}
      onSubmit={(event) => {
        void handleSubmit(submit)(event);
      }}
      noValidate
      aria-label="Send an enquiry"
    >
      <div className="honeypot" aria-hidden="true">
        <Label htmlFor="_gotcha">Leave this field empty</Label>
        <Input
          id="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          {...register("_gotcha")}
        />
      </div>
      <div className="form-row">
        <div className="form-field">
          <Label htmlFor="contact-name">
            Full name <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="contact-name"
            autoComplete="name"
            maxLength={100}
            placeholder="Your name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p className="field-error" id="name-error" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="form-field">
          <Label htmlFor="contact-email">
            Email address <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@company.com"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p className="field-error" id="email-error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>
      <div className="form-field">
        <Label htmlFor="contact-subject">
          Subject <span aria-hidden="true">*</span>
        </Label>
        <Input
          id="contact-subject"
          maxLength={120}
          placeholder="What would you like to discuss?"
          aria-required="true"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
        {errors.subject && (
          <p className="field-error" id="subject-error" role="alert">
            {errors.subject.message}
          </p>
        )}
      </div>
      <div className="form-field">
        <Label htmlFor="contact-message">
          Message <span aria-hidden="true">*</span>
        </Label>
        <Textarea
          id="contact-message"
          rows={6}
          maxLength={5000}
          placeholder="A little about the opportunity or project…"
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={
            errors.message ? "message-help message-error" : "message-help"
          }
          {...register("message")}
        />
        <p className="field-help" id="message-help">
          20–5,000 characters. Please avoid sharing confidential information.
        </p>
        {errors.message && (
          <p className="field-error" id="message-error" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>
      {errors["_gotcha"] && (
        <p role="alert" className="field-error">
          Unable to submit this form. Please use the email link.
        </p>
      )}
      <div className="form-submit">
        <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <>
              Sending
              <Spinner size={17} />
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight size={17} aria-hidden="true" />
            </>
          )}
        </Button>
        {/* <span>All fields are required.</span> */}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {status === "success" && (
          <Alert variant="success" className="form-success-alert">
            <CheckCircle2 size={19} aria-hidden="true" />
            <div>
              <AlertTitle>Message submitted</AlertTitle>
              <AlertDescription>
                Thank you—your message has been submitted. I’ll get back to you
                by email.
              </AlertDescription>
            </div>
          </Alert>
        )}
      </div>
      {status === "error" && (
        <Alert variant="destructive" role="alert" className="form-error-alert">
          <AlertDescription>
            Your message could not be submitted. Your text is still here so you
            can retry, or <a href={`mailto:${site.email}`}>email me directly</a>
            .
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}

function MailFallback() {
  return (
    <>
      <p>The enquiry form is temporarily unavailable.</p>
      <a className="text-link" href={`mailto:${site.email}`}>
        Email me directly
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <p className="field-help">You can also get in touch through LinkedIn.</p>
    </>
  );
}
