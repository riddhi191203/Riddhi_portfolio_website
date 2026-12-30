import { resumeData } from "./resumeData";
import { notes, usage } from "./skillUsage";

const { basics, experience, projects, education, certifications, skills } = resumeData;

export type Answer = { text: string; links?: [string, string][]; action?: "resume" };

const job = experience[0];
const contact: [string, string][] = [
  ["Email", `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(basics.email)}`],
  ["LinkedIn", `https://${basics.links.linkedin}`],
  ["GitHub", `https://${basics.links.github}`],
];

// Lower case, with punctuation that is not part of a skill name turned into spaces.
const clean = (value: string) => ` ${value.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim()} `;

// "React.js (v19)" is asked about as "react".
const shortName = (skill: string) => clean(skill.replace(/\(.*?\)/g, "").replace(/\.js\b/gi, ""));

const has = (question: string, words: string[]) => words.some((word) => question.includes(clean(word)));

export function answer(input: string): Answer {
  const q = clean(input);

  if (has(q, ["resume", "cv"])) return { text: "Here is Riddhi's résumé. You can download it from the viewer.", action: "resume" };
  if (has(q, ["contact", "email", "phone", "reach", "linkedin", "github", "call"])) return { text: `Email: ${basics.email}\nPhone: ${basics.phone}\nLocation: ${basics.location}`, links: contact };
  if (has(q, ["hire", "available", "availability", "open to", "looking", "job", "full time"])) return { text: "Yes. Riddhi is looking for full-time full stack developer roles.", links: contact };

  const project = projects.find((p) => q.includes(clean(p.title.replace(/ AI$/, ""))));
  if (project && !has(q, ["role", "work at", "experience", "do at"])) {
    const links: [string, string][] = [["Live project", project.demo]];
    if (project.github) links.push(["Source", project.github]);
    return { text: `${project.title}\n\n${project.bullets.slice(0, 2).join("\n\n")}`, links };
  }

  if (has(q, ["experience", "work", "role", "company", "vayon", "current", "intern"])) {
    return { text: `${job.role} at ${job.company}, ${job.period} (${job.mode}).\n\n${job.bullets.slice(0, 3).join("\n\n")}` };
  }

  if (has(q, ["certification", "certified", "certificate", "azure", "ai 102"])) return { text: certifications.map((c) => `${c.title}, ${c.issuer}, ${c.date}.`).join("\n") };

  const skill = skills.flatMap((group) => group.skills).find((name) => q.includes(shortName(name)));
  if (skill) {
    const used = usage[skill] ?? [];
    return { text: used.length ? `Yes, ${skill} is used in ${used.join(", ")}.` : `${skill} ${notes[skill] ?? "is part of Riddhi's toolkit, outside the projects shown here."}` };
  }

  if (has(q, ["project", "projects", "built", "portfolio"])) {
    return { text: `Riddhi works on ${projects.map((p) => p.title).join(", ")}. Ask me about any of them.`, links: projects.map((p) => [p.title, p.demo]) };
  }
  if (has(q, ["skill", "skills", "stack", "tech", "technology", "technologies"])) return { text: skills.slice(0, 4).map((g) => `${g.category}: ${g.skills.join(", ")}`).join("\n\n") };
  if (has(q, ["education", "college", "study", "degree", "cgpa", "b tech", "university"])) {
    return { text: education.map((e) => `${e.degree}, ${e.branch}\nGeetanjali Institute of Technical Studies, ${e.period}\n${e.cgpaOrYear}`).join("\n") };
  }
  if (has(q, ["hi", "hello", "hey", "namaste"])) return { text: "Hello! Ask me about Riddhi's work, projects, skills or how to get in touch." };
  if (has(q, ["who", "about", "riddhi", "introduce", "yourself"])) return { text: basics.summary };

  return { text: "I can only answer from Riddhi's résumé. Try asking about projects, experience, a skill such as Docker, education or contact details.", links: contact.slice(0, 1) };
}
