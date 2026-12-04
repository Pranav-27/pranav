import { useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { projects } from "@/data/site";

export default function Projects() {
  const [i, setI] = useState(0);
  const p = projects[i];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <ul className="flex flex-col gap-3" aria-label="Projects">
          {projects.map((x, n) => (
            <li key={x.id}>
              <button
                type="button"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                className={`card card--lift w-full cursor-pointer text-left ${n === i ? "!border-ink bg-mint/40" : ""}`}
              >
                <span className="label">{x.role}</span>
                <span className="h3 mt-1 block">{x.title}</span>
                <span className="mt-2 block text-base">{x.summary}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <article className="card !p-6 sm:!p-8 lg:col-span-8" aria-live="polite" key={p.id}>
        <p className="label">{p.role}</p>
        <h3 className="h3 mt-1 !text-2xl">{p.title}</h3>

        <dl className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <dt className="label">Problem</dt>
            <dd className="mt-2 text-base">{p.problem}</dd>
          </div>
          <div>
            <dt className="label">Approach</dt>
            <dd className="mt-2">
              <ul className="flex flex-col gap-2 text-base">
                {p.approach.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                    {a}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        {p.steps.length > 0 && (
        <ol className="mt-8 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3" aria-label="Architecture">
          {p.steps.map((s, n) => (
            <li key={s} className="flex flex-1 items-center gap-2 sm:flex-none">
              <span className="flex h-11 flex-1 items-center justify-center rounded-lg border border-hair bg-surface px-3 text-sm font-medium sm:flex-none">{s}</span>
              {n < p.steps.length - 1 && (
                <>
                  <ArrowRight aria-hidden="true" className="hidden size-4 shrink-0 text-ink/50 sm:block" />
                  <ArrowDown aria-hidden="true" className="size-4 shrink-0 text-ink/50 sm:hidden" />
                </>
              )}
            </li>
          ))}
        </ol>
        )}

        <ul className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="Results">
          {p.results.map((r) => (
            <li key={r.label} className="rounded-xl bg-surface p-5">
              <p className="text-[2rem] font-medium leading-none tracking-tight">{r.value}</p>
              <p className="mt-2 text-base">{r.label}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {p.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {p.links.map((l) => (
              <a key={l.label} className="link" href={l.href}>{l.label}</a>
            ))}
          </p>
        </div>
      </article>
    </div>
  );
}
