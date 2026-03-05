import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  AlertCircle,
  CheckCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { actor } = useActor();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      if (!actor) throw new Error("Not connected");
      await actor.submitContactForm(
        form.name,
        form.email,
        form.phone.trim() || null,
        form.subject,
        form.message,
      );
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section id="contact" className="py-28 lg:py-36 bg-surface-1">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div>
            <motion.p
              className="section-label mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Get In Touch
            </motion.p>
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05] tracking-tight mb-8"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Let's Build Something{" "}
              <span className="text-gold italic">Remarkable</span>
            </motion.h2>

            <motion.p
              className="text-text-secondary text-base leading-relaxed mb-12 max-w-md"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Every extraordinary project begins with a conversation. Tell us
              about your vision and we'll tell you how we can make it real.
            </motion.p>

            {/* Contact Info */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {[
                {
                  Icon: MapPin,
                  label: "Address",
                  value:
                    "Urban Hevan Studio, Bandra West, Mumbai, Maharashtra, India",
                },
                {
                  Icon: Mail,
                  label: "Email",
                  value: "studio@urbanhevan.com",
                },
                {
                  Icon: Phone,
                  label: "Phone",
                  value: "+91 98765 43210",
                },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-border flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="section-label text-[0.6rem] mb-0.5">
                      {label}
                    </p>
                    <p className="text-foreground text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {status === "success" ? (
              <motion.div
                data-ocid="contact.success_state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-16 gap-6 border border-gold/30 bg-surface-2"
              >
                <div className="w-16 h-16 flex items-center justify-center border border-gold">
                  <CheckCircle className="text-gold" size={28} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-light text-foreground mb-2">
                    Message Received
                  </h3>
                  <p className="text-text-secondary text-sm max-w-xs">
                    Thank you for reaching out. A member of our team will be in
                    touch within 24 hours.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setStatus("idle")}
                  className="mt-2 border-border text-foreground hover:border-gold hover:text-gold rounded-none font-heading text-xs tracking-widest uppercase"
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="section-label text-[0.65rem]"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      data-ocid="contact.input"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`bg-surface-2 border-border focus:border-gold rounded-none h-11 text-sm placeholder:text-text-muted ${
                        errors.name ? "border-destructive" : ""
                      }`}
                    />
                    {errors.name && (
                      <p className="text-destructive text-xs">{errors.name}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="section-label text-[0.65rem]"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      data-ocid="contact.search_input"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`bg-surface-2 border-border focus:border-gold rounded-none h-11 text-sm placeholder:text-text-muted ${
                        errors.email ? "border-destructive" : ""
                      }`}
                    />
                    {errors.email && (
                      <p className="text-destructive text-xs">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone + Subject row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="section-label text-[0.65rem]"
                    >
                      Phone (optional)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="bg-surface-2 border-border focus:border-gold rounded-none h-11 text-sm placeholder:text-text-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="subject"
                      className="section-label text-[0.65rem]"
                    >
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      placeholder="New Project / Inquiry"
                      value={form.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      className={`bg-surface-2 border-border focus:border-gold rounded-none h-11 text-sm placeholder:text-text-muted ${
                        errors.subject ? "border-destructive" : ""
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-destructive text-xs">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="section-label text-[0.65rem]"
                  >
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    data-ocid="contact.textarea"
                    placeholder="Tell us about your project — site, brief, vision, timeline..."
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={6}
                    className={`bg-surface-2 border-border focus:border-gold rounded-none text-sm placeholder:text-text-muted resize-none ${
                      errors.message ? "border-destructive" : ""
                    }`}
                  />
                  {errors.message && (
                    <p className="text-destructive text-xs">{errors.message}</p>
                  )}
                </div>

                {/* Error state */}
                {status === "error" && (
                  <motion.div
                    data-ocid="contact.error_state"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-4 border border-destructive/40 bg-destructive/10"
                  >
                    <AlertCircle
                      size={16}
                      className="text-destructive flex-shrink-0"
                    />
                    <p className="text-destructive text-sm">
                      Something went wrong. Please try again or email us
                      directly.
                    </p>
                  </motion.div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  data-ocid="contact.submit_button"
                  disabled={status === "loading"}
                  className="w-full bg-gold hover:bg-gold-light text-background font-heading font-semibold text-xs tracking-widest uppercase py-6 rounded-none transition-all duration-300 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
