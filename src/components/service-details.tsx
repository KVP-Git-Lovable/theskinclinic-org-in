import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, CalendarClock, CheckCircle2, Phone, ShieldAlert } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CLINIC } from "@/lib/clinic";
import type { Service } from "@/lib/services";
import type { ServiceDetail } from "@/lib/service-details";

const h2 = "font-display text-3xl md:text-[2.5rem] mb-5";

/** The same questions every patient asks, whatever the treatment. */
const COMMON_FAQS = [
  {
    q: "How much does it cost?",
    a: `The cost depends on the area treated, the number of sessions and your plan, so it is given after your doctor has seen you. Call ${CLINIC.phoneDisplay} or message us on WhatsApp and the team will guide you.`,
  },
  {
    q: "Do I have to book the treatment at my first visit?",
    a: "No. Consult first, commit later. Your doctor explains your options, the risks and the alternatives, and you decide in your own time.",
  },
  {
    q: "How do I know it is right for me?",
    a: "Suitability is decided by your doctor after examining you and asking about your health, medicines and goals. Sometimes a different treatment, or a combination, is the better choice.",
  },
];

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-navy/15 p-7">
      <h3 className="font-display text-2xl mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 leading-snug opacity-85">
            <CheckCircle2 className="size-5 mt-0.5 shrink-0 text-sage" strokeWidth={1.5} />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The longer, treatment-specific part of a treatment page. The content lives in lib/service-details.ts. */
export function ServiceDetails({ service, detail }: { service: Service; detail: ServiceDetail }) {
  const faqs = [...detail.faqs, ...COMMON_FAQS];

  return (
    <>
      <Reveal>
        <h2 className={h2}>{service.name} in more detail</h2>
        <div className="space-y-4">
          {detail.inDetail.map((p) => (
            <p key={p.slice(0, 30)} className="text-lg leading-[1.75] opacity-80">
              {p}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2 className={h2}>What happens at your visit</h2>
        <ol className="space-y-5">
          {detail.visit.map((v, i) => (
            <li key={v} className="flex gap-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-dark text-ivory text-sm">{i + 1}</span>
              <p className="text-lg leading-[1.7] opacity-80 pt-0.5">{v}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <CheckList title="Before your session" items={detail.before} />
          <CheckList title="Aftercare" items={detail.after} />
        </div>
      </Reveal>

      <Reveal>
        <div className="flex gap-5 border-l-2 border-[#dcc08a] bg-mist/50 p-7">
          <CalendarClock className="size-7 shrink-0 text-sage-dark" strokeWidth={1.25} />
          <div>
            <h3 className="font-display text-2xl mb-2">Results: what to expect, and when</h3>
            <p className="text-lg leading-[1.7] opacity-80">{detail.results}</p>
            <p className="mt-3 text-sm opacity-60">
              Sessions: {service.sessions}. Downtime: {service.downtime.charAt(0).toLowerCase() + service.downtime.slice(1)}.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="border border-navy/15 p-7">
            <h3 className="font-display text-2xl mb-4">Tell your doctor first if…</h3>
            <ul className="space-y-3">
              {detail.tellDoctor.map((t) => (
                <li key={t} className="flex gap-3 leading-snug opacity-85">
                  <ShieldAlert className="size-5 mt-0.5 shrink-0 text-sage-dark" strokeWidth={1.5} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-navy/15 p-7">
            <h3 className="font-display text-2xl mb-4">Possible side effects</h3>
            <ul className="space-y-3">
              {detail.sideEffects.map((s) => (
                <li key={s} className="flex gap-3 leading-snug opacity-85">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-sage-dark" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div role="note" className="flex gap-4 border border-navy/20 bg-ivory p-6">
          <AlertTriangle className="size-6 shrink-0 text-sage-dark" strokeWidth={1.5} />
          <div>
            <p className="font-medium">When to contact us after treatment</p>
            <p className="mt-1.5 leading-relaxed opacity-80">
              Call the clinic if you notice {detail.callUs}
            </p>
            <a href={CLINIC.phoneHref} className="mt-3 inline-flex items-center gap-2 text-sm text-sage-dark hover:underline">
              <Phone className="size-4" /> {CLINIC.phoneDisplay}
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <h2 className={h2}>Common questions</h2>
        <Accordion type="single" collapsible className="border-t border-navy/15">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-navy/15">
              <AccordionTrigger className="py-5 text-left text-lg font-normal hover:no-underline hover:text-sage-dark">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-[1.7] opacity-80">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-[12.5px] uppercase tracking-[0.25em] hover:text-sage transition-colors">
          Ask us about {service.name} <ArrowRight className="size-3.5" />
        </Link>
      </Reveal>
    </>
  );
}
