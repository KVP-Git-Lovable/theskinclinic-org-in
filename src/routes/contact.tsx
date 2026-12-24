import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Briefcase, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { CLINIC } from "@/lib/clinic";
import { supabase } from "@/integrations/supabase/client";
import clinicStreet from "@/assets/clinic/clinic-street.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Careers | The Skin Clinic, Mangaluru" },
      {
        name: "description",
        content:
          "Book a dermatology consultation or join our team at The Skin Clinic, Mangaluru. Vyasa Rao Road, Kadri Kambla Road. Call +91 96201 23030.",
      },
      { property: "og:title", content: "Contact & Careers | The Skin Clinic, Mangaluru" },
      { property: "og:description", content: "Book a consultation, find us on the map, or explore careers at The Skin Clinic, Mangaluru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const QUICK = [
  { icon: Phone, label: "Call us", value: CLINIC.phoneDisplay, href: CLINIC.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: CLINIC.whatsappHref },
  { icon: Mail, label: "Email", value: CLINIC.email, href: `mailto:${CLINIC.email}` },
  { icon: MapPin, label: "Directions", value: "Open in Google Maps", href: CLINIC.mapHref },
] as const;

const FIND_US = ["Google search", "Instagram", "Facebook", "YouTube", "Friend or family", "Passed by the clinic", "Other"];

const INTERESTS = [
  "Skin consultation",
  "Laser hair reduction",
  "Acne / scar treatment",
  "Pigmentation / melasma",
  "Aesthetic / anti-ageing",
];

const label = "mb-2 block text-[11.5px] uppercase tracking-[0.2em] text-navy/70";
const field =
  "w-full border border-navy/15 bg-ivory/60 px-4 py-3.5 outline-none transition-colors placeholder:text-navy/35 focus:border-sage focus:bg-white focus:ring-2 focus:ring-sage/25";

function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Hidden honeypot field: real visitors never fill it in, bots usually do.
    if (String(data.get("website") ?? "").trim() !== "") {
      setSent(true);
      form.reset();
      return;
    }
    setSubmitting(true);
    const enquiry = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      interest: String(data.get("interest") ?? "") || null,
      source: String(data.get("source") ?? "") || null,
      message: String(data.get("message") ?? "").trim() || null,
    };
    const { error } = await supabase.from("contact_enquiries").insert(enquiry);
    setSubmitting(false);
    if (error) {
      console.error("[contact] enquiry not saved", error.message);
      toast.error(`Sorry, we couldn't send that. Please call ${CLINIC.phoneDisplay} or message us on WhatsApp.`);
      return;
    }
    // Email the clinic. The enquiry is already saved, so the visitor isn't kept waiting or shown an error if this fails.
    void fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      keepalive: true,
    }).catch((err) => console.error("[contact] clinic email not sent", err));
    setSent(true);
    toast.success("Thank you — we'll be in touch within 24 hours.");
    form.reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-ivory text-navy overflow-x-hidden">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 xl:min-h-[30rem]">
          <p className="text-[12.5px] uppercase tracking-[0.4em] opacity-50 mb-8 animate-fade-up">Contact us</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl xl:text-7xl 2xl:text-8xl leading-[0.95] animate-fade-up">
            Let's talk about
            <br />
            <em className="text-sage">your skin.</em>
          </h1>
          <div className="h-px w-24 bg-sage mt-10 origin-left animate-line-draw" style={{ animationDelay: "0.5s" }} />
        </div>
        {/* Full-bleed photo: a banner under the heading on smaller screens, the right 38% of the hero on wide ones. */}
        <div className="relative aspect-[16/9] overflow-hidden xl:absolute xl:inset-y-0 xl:right-0 xl:aspect-auto xl:w-[38%]">
          <img
            src={clinicStreet}
            alt="The Skin Clinic and its signboard on Kadri Kambla Road, Mangaluru"
            style={{ objectPosition: "52% center" }}
            className="hero-kenburns absolute inset-0 size-full object-cover"
            fetchPriority="high"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 text-[11.5px] uppercase tracking-[0.35em] text-ivory/90">Find us · Kadri Kambla Road</p>
        </div>
      </section>

      {/* Quick actions */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK.map((q, i) => (
            <Reveal key={q.label} delay={i * 80}>
              <a
                href={q.href}
                target={q.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group relative block h-full overflow-hidden border border-navy/15 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-navy before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-navy before:transition-transform before:duration-500 hover:before:scale-y-100 hover:text-ivory"
              >
                <span className="relative z-10 block">
                  <q.icon className="size-7 text-sage mb-8 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
                  <span className="block text-[11.5px] uppercase tracking-[0.25em] opacity-60 mb-2">{q.label}</span>
                  <span className="flex items-center justify-between gap-2 font-display text-xl break-all">
                    {q.value}
                    <ArrowUpRight className="size-4 shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + map */}
      <section id="book" className="scroll-mt-24 bg-mist/40 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid items-start lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-7">
            <div className="border border-navy/10 border-t-4 border-t-[#dcc08a] bg-white p-6 sm:p-10 shadow-xl shadow-navy/5">
              <p className="text-[12.5px] uppercase tracking-[0.4em] text-sage-dark mb-3">Appointments</p>
              <h2 className="font-display text-4xl md:text-5xl">Book a consultation</h2>
              <p className="mt-3 leading-relaxed opacity-70">
                Tell us a little about your concern and the clinic team will call you to fix a time.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                <div>
                  <label htmlFor="name" className={label}>Your name</label>
                  <input id="name" name="name" required maxLength={120} type="text" placeholder="Full name" autoComplete="name" className={field} />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className={label}>Phone number</label>
                    <input id="phone" name="phone" required minLength={5} maxLength={30} type="tel" placeholder="Mobile number" autoComplete="tel" className={field} />
                  </div>
                  <div>
                    <label htmlFor="email" className={label}>Email address</label>
                    <input id="email" name="email" required maxLength={200} type="email" placeholder="you@example.com" autoComplete="email" className={field} />
                  </div>
                </div>

                <fieldset>
                  <legend className={label}>I'm interested in</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {INTERESTS.map((o, i) => (
                      <label key={o} className="cursor-pointer">
                        <input type="radio" name="interest" value={o} defaultChecked={i === 0} className="peer sr-only" />
                        <span className="block rounded-full border border-navy/20 px-4 py-2.5 text-sm transition-colors hover:border-sage peer-checked:border-navy peer-checked:bg-navy peer-checked:text-ivory peer-focus-visible:ring-2 peer-focus-visible:ring-sage peer-focus-visible:ring-offset-2">
                          {o}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="source" className={label}>How did you find us?</label>
                  <select id="source" name="source" className={field}>
                    {FIND_US.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={label}>
                    Anything else you'd like us to know? <span className="normal-case tracking-normal opacity-70">(optional)</span>
                  </label>
                  <textarea id="message" name="message" maxLength={2000} rows={4} placeholder="Your concern, preferred day or time…" className={`${field} resize-none`} />
                </div>

                <button
                  type="submit"
                  disabled={sent || submitting}
                  className="group flex w-full items-center justify-center gap-3 bg-navy px-8 py-5 text-[12.5px] uppercase tracking-[0.25em] text-ivory transition-all duration-300 hover:bg-sage-dark hover:shadow-xl disabled:opacity-60"
                >
                  {submitting ? (
                    <>Sending…</>
                  ) : sent ? (
                    <>
                      <CheckCircle2 className="size-4" /> Sent — thank you
                    </>
                  ) : (
                    <>
                      Request appointment <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>

                <p className="text-center text-sm opacity-70">
                  Prefer to talk?{" "}
                  <a href={CLINIC.phoneHref} className="underline underline-offset-4 hover:text-sage-dark">Call us</a> or{" "}
                  <a href={CLINIC.whatsappHref} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-sage-dark">message us on WhatsApp</a>.
                </p>
              </form>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:sticky lg:top-28" delay={150}>
            <div className="overflow-hidden bg-navy text-ivory shadow-xl shadow-navy/10">
              <div className="relative aspect-[4/3]">
                <iframe
                  title="The Skin Clinic on Google Maps"
                  src={CLINIC.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="space-y-7 p-8">
                <div className="flex gap-4">
                  <MapPin className="size-5 mt-1 shrink-0 text-[#dcc08a]" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.25em] opacity-55 mb-2">Visit us</p>
                    {CLINIC.addressLines.map((l) => (
                      <p key={l} className="leading-relaxed">{l}</p>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 border-t border-ivory/15 pt-7">
                  <Clock className="size-5 mt-1 shrink-0 text-[#dcc08a]" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.25em] opacity-55 mb-2">Hours</p>
                    <p className="leading-relaxed">{CLINIC.hoursDay}, {CLINIC.hoursTime}</p>
                  </div>
                </div>
                <div className="flex gap-4 border-t border-ivory/15 pt-7">
                  <Phone className="size-5 mt-1 shrink-0 text-[#dcc08a]" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.25em] opacity-55 mb-2">Phone</p>
                    <a href={CLINIC.phoneHref} className="block leading-relaxed hover:text-[#dcc08a]">{CLINIC.phoneDisplay}</a>
                    <a href={CLINIC.phone2Href} className="block leading-relaxed hover:text-[#dcc08a]">{CLINIC.phone2Display}</a>
                  </div>
                </div>
                <a
                  href={CLINIC.mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-3 border border-ivory/30 px-6 py-4 text-[12.5px] uppercase tracking-[0.25em] transition-colors hover:bg-ivory hover:text-navy"
                >
                  Get directions <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="scroll-mt-24 bg-navy text-ivory py-28 relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 size-[30rem] rounded-full bg-sage/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-[12.5px] uppercase tracking-[0.4em] opacity-50 mb-6">Careers</p>
            <h2 className="font-display text-5xl md:text-[4.25rem] leading-[1.05]">
              Join our <em className="text-sage">team.</em>
            </h2>
            <div className="h-px w-16 bg-sage my-8" />
            <p className="leading-relaxed opacity-75">
              The Skin Clinic brings the latest technology and state-of-the-art equipment to skin care and cosmetic
              treatments. Our experienced, qualified doctors and caring staff are why patients keep coming back.
            </p>
            <p className="mt-5 leading-relaxed opacity-75">Want to join us? Send your CV, or call to talk it through.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={`mailto:${CLINIC.careersEmail}?subject=Application%20-%20The%20Skin%20Clinic`}
                className="group inline-flex items-center gap-3 bg-ivory text-navy px-8 py-4 text-[12.5px] uppercase tracking-[0.25em] transition-all duration-300 hover:bg-sage hover:text-ivory hover:-translate-y-0.5"
              >
                <Mail className="size-4" /> Email your CV
              </a>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center gap-3 border border-ivory/30 px-8 py-4 text-[12.5px] uppercase tracking-[0.25em] transition-colors hover:bg-ivory hover:text-navy"
              >
                <Phone className="size-4" /> {CLINIC.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-sm opacity-60">{CLINIC.careersEmail}</p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={150}>
            <p className="text-[11.5px] uppercase tracking-[0.3em] opacity-50 mb-5">Current openings</p>
            <article className="group border border-ivory/15 p-8 md:p-10 transition-all duration-500 hover:border-sage hover:bg-ivory/5">
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center border border-ivory/20 text-sage transition-transform duration-500 group-hover:rotate-6">
                    <Briefcase className="size-5" strokeWidth={1.25} />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl">Dermatosurgeon</h3>
                    <p className="text-[11.5px] uppercase tracking-[0.25em] opacity-50 mt-1">Mangaluru · Full time</p>
                  </div>
                </div>
              </div>
              <p className="mt-8 text-[12.5px] uppercase tracking-[0.25em] opacity-60 mb-4">Requirements</p>
              <ul className="space-y-3">
                {[
                  "MD in Dermatology, Venereology and Leprology",
                  "Fellowship in dermatosurgery and hair transplant",
                  "Proficiency with dermatological tools",
                  "Excellent written and verbal communication",
                  "Good interpersonal skills",
                ].map((r) => (
                  <li key={r} className="flex gap-3 leading-relaxed opacity-85">
                    <CheckCircle2 className="size-4 mt-1 shrink-0 text-sage" strokeWidth={1.5} />
                    {r}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${CLINIC.careersEmail}?subject=Application%20-%20Dermatosurgeon`}
                className="mt-9 inline-flex items-center gap-2 text-[12.5px] uppercase tracking-[0.25em] border-b border-ivory/60 pb-1 transition-colors hover:text-sage hover:border-sage"
              >
                Apply for this role <ArrowUpRight className="size-3.5" />
              </a>
            </article>
            <p className="mt-5 text-sm opacity-55">
              Don't see your role? Send us your CV anyway; we're always glad to meet caring, skilled people.
            </p>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
