"use client";

import { useState, type CSSProperties } from "react";

type Role = "student" | "faculty" | "admin";
const roles: Role[] = ["student", "faculty", "admin"];
const terms = { Autumn: "01", Summer: "02", Fall: "03" } as const;
type Term = keyof typeof terms;
const years = ["2023", "2024", "2025", "2026"];

type Part = { text: string; means: string };

/** Same numbering as user.utils.ts in university-management-auth-service. */
function makeId(role: Role, n: number, year: string, term: Term): Part[] {
  const seq = { text: String(n).padStart(5, "0"), means: `${role} number ${n}` };
  if (role === "student")
    return [
      { text: year.substring(2), means: `joined ${year}` },
      { text: terms[term], means: `${term} term` },
      seq,
    ];
  return [{ text: role === "faculty" ? "F-" : "A-", means: role }, seq];
}

const blank = (part: Part, i: number, total: number) =>
  i === total - 1 ? "number" : total === 3 ? ["year", "term"][i] : part.means;

const joined = (parts: Part[]) => parts.map((p) => p.text).join("");

function Rolling({ text }: { text: string }) {
  return [...text].map((ch, i) =>
    /\d/.test(ch) ? (
      <span className="digit" key={i}>
        <span
          className="reel"
          style={{ "--n": Number(ch), "--d": `${i * 45}ms` } as CSSProperties}
        >
          {"0123456789".split("").map((d) => (
            <span key={d}>{d}</span>
          ))}
        </span>
      </span>
    ) : (
      <span className="digit still" key={i}>
        {ch}
      </span>
    ),
  );
}

export function IdMaker() {
  const [role, setRole] = useState<Role>("student");
  const [year, setYear] = useState("2026");
  const [term, setTerm] = useState<Term>("Fall");
  const [counts, setCounts] = useState({ student: 0, faculty: 0, admin: 0 });
  const [made, setMade] = useState<Part[][]>([]);

  const current = made[0] ?? makeId(role, 0, year, term);
  const create = () => {
    const n = counts[role] + 1;
    setCounts({ ...counts, [role]: n });
    setMade([makeId(role, n, year, term), ...made].slice(0, 5));
  };

  return (
    <div className="idmaker">
      <div className="id" aria-hidden="true">
        {current.map((part, i) => (
          <span className="part" key={`${current.length}-${i}`}>
            <span className="glyphs">
              <Rolling text={part.text} />
            </span>
            <span className="means">{made.length ? part.means : blank(part, i, current.length)}</span>
          </span>
        ))}
      </div>
      <p className="sr-only" role="status">
        {made.length
          ? `Created ${joined(current)}: ${current.map((p) => p.means).join(", ")}`
          : ""}
      </p>

      <div className="controls">
        <fieldset>
          <legend>Account type</legend>
          <div className="segments">
            {roles.map((r) => (
              <label key={r}>
                <input
                  type="radio"
                  name="role"
                  checked={role === r}
                  onChange={() => setRole(r)}
                />
                <span>{r[0].toUpperCase() + r.slice(1)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="field" data-off={role !== "student" || undefined}>
          Year
          <select
            value={year}
            disabled={role !== "student"}
            onChange={(e) => setYear(e.target.value)}
          >
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label className="field" data-off={role !== "student" || undefined}>
          Term
          <select
            value={term}
            disabled={role !== "student"}
            onChange={(e) => setTerm(e.target.value as Term)}
          >
            {Object.keys(terms).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <button type="button" className="button light" onClick={create}>
          Create {role}
        </button>
      </div>

      <ol className="made" aria-label="Recently created IDs">
        {made.slice(1).map((p) => (
          <li key={joined(p)}>{joined(p)}</li>
        ))}
      </ol>
    </div>
  );
}
