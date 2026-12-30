import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { resumeData } from "../data/resumeData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const card = "h-full rounded-3xl border border-line bg-card p-7";

export default function CertificationEducation() {
  const { education, certifications } = resumeData;

  return (
    <section id="education" className="shell pb-20">
      <SectionHeading eyebrow="Education" title="Study and certification" />
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item) => (
          <Reveal key={item.institution}>
            <article className={card}>
              <GraduationCap className="h-6 w-6 text-accent" />
              <h3 className="mt-5 font-display text-2xl">Geetanjali Institute of Technical Studies</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.degree}, {item.branch}<br />{item.period} · {item.location}</p>
              <p className="mt-4 text-sm font-semibold text-accent">{item.cgpaOrYear}</p>
            </article>
          </Reveal>
        ))}
        {certifications.map((item) => (
          <Reveal key={item.title} delay={0.1}>
            <article className={card}>
              <Award className="h-6 w-6 text-accent" />
              <h3 className="mt-5 font-display text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.issuer}</p>
              <p className="mt-4 text-sm font-semibold text-accent">{item.date}</p>
              {item.url && (
                <a href={item.url} target="_blank" rel="noreferrer" className="btn mt-5 !py-2">
                  View certificate<ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
