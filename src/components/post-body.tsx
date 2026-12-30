import { Fragment } from "react";
import { Reveal } from "@/components/reveal";
import type { BlogPost } from "@/lib/blog";
import type { Span } from "@/lib/published";

function Spans({ spans }: { spans: Span[] }) {
  return (
    <>
      {spans.map((s, i) => {
        const text = s.bold ? <strong>{s.text}</strong> : s.text;
        return s.to ? (
          <a key={i} href={s.to} className="underline decoration-sage underline-offset-4 hover:text-sage-dark">
            {text}
          </a>
        ) : (
          <Fragment key={i}>{text}</Fragment>
        );
      })}
    </>
  );
}

function Block({ b }: { b: BlogPost["body"][number] }) {
  switch (b.type) {
    case "h":
      return <h2 className="font-display text-3xl md:text-[2.5rem] text-navy pt-6">{b.text}</h2>;
    case "ul":
      return (
        <ul className="space-y-3 border-l-2 border-sage pl-6">
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case "list":
      return (
        <ul className="space-y-3 border-l-2 border-sage pl-6">
          {b.items.map((it, i) => (
            <li key={i}>
              <Spans spans={it} />
            </li>
          ))}
        </ul>
      );
    case "rich":
      return (
        <p>
          <Spans spans={b.spans} />
        </p>
      );
    case "table": {
      const [head = [], ...rows] = b.rows;
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-base">
            <thead>
              <tr>
                {head.map((c, i) => (
                  <th key={i} className="border-b-2 border-sage px-3 py-2 text-left">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} className="border-b border-navy/10 px-3 py-2 align-top">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "img":
      return <img src={b.src} alt={b.alt} loading="lazy" className="w-full aspect-[16/9] object-cover shadow-xl" />;
    case "faq":
      return (
        <dl className="space-y-6">
          {b.items.map((f, i) => (
            <div key={i}>
              <dt className="font-display text-2xl text-navy">{f.q}</dt>
              <dd className="mt-2">{f.a}</dd>
            </div>
          ))}
        </dl>
      );
    default:
      return <p>{b.text}</p>;
  }
}

export function PostBody({ post }: { post: BlogPost }) {
  return (
    <div className="space-y-6 text-lg leading-[1.8] opacity-85">
      {post.body.map((b, i) => (
        <Reveal key={i}>
          <Block b={b} />
        </Reveal>
      ))}
    </div>
  );
}
