import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { resumeData } from "../data/resumeData";
import Logo from "./Logo";

export default function Footer() {
  const { basics } = resumeData;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(basics.email)}`;

  return (
    <footer id="contact" className="border-t border-line bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.18),transparent_60%)]">
      <div className="shell pb-28 pt-20 text-center">
        <Logo size={56} className="mx-auto" />
        <h2 className="title mt-6">Let’s build something <em className="text-accent">good</em>.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">Hiring a full stack developer? I would be glad to hear about the role.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={gmail} target="_blank" rel="noreferrer" className="btn btn-accent"><Mail className="h-4 w-4" />Email me</a>
          <a href={`https://${basics.links.linkedin}`} target="_blank" rel="noreferrer" className="btn"><Linkedin className="h-4 w-4" />LinkedIn</a>
          <a href={`https://${basics.links.github}`} target="_blank" rel="noreferrer" className="btn"><Github className="h-4 w-4" />GitHub</a>
        </div>
        <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" />{basics.email}</span>
          <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4" />{basics.phone}</span>
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{basics.location}</span>
        </p>
        <p className="mt-12 text-xs text-muted/70">© {new Date().getFullYear()} Riddhi Jain</p>
      </div>
    </footer>
  );
}
