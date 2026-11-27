import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import Section from "../layout/Section";
import GithubIcon from "../layout/GithubIcon";
import { site } from "../../data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validate = (v) => ({
  ...(v.name.trim() ? {} : { name: "Please enter your name." }),
  ...(EMAIL_RE.test(v.email) ? {} : { email: "Please enter a valid email address." }),
  ...(v.message.trim().length >= 10 ? {} : { message: "Message should be at least 10 characters." }),
});
const fieldCls = "mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3 outline-none transition-colors focus:border-accent";
const info = "inline-flex min-h-11 items-center gap-3 text-muted transition-colors hover:text-fg";

function Field({ k, label, type = "text", area, value, error, onChange }) {
  const Tag = area ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={`c-${k}`} className="text-sm font-medium">{label}</label>
      <Tag id={`c-${k}`} name={k} type={area ? undefined : type} rows={area ? 5 : undefined} value={value} onChange={onChange}
        autoComplete={k === "name" || k === "email" ? k : undefined} required
        aria-invalid={Boolean(error)} aria-describedby={error ? `c-${k}-err` : undefined} className={fieldCls} />
      {error && <p id={`c-${k}-err`} role="alert" className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const bind = (k) => ({
    k,
    value: values[k],
    error: errors[k],
    onChange: (e) => {
      const nextValues = { ...values, [k]: e.target.value };
      setValues(nextValues);
      setErrors((current) =>
        Object.keys(current).length ? validate(nextValues) : current,
      );
    },
  });

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Message from ${values.name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <Section id="contact" index="07" label="CONTACT" title="Let's build something." wide>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-muted">I'm open to internship opportunities, software development projects, and connecting with people in technology.</p>
          <ul className="mt-8">
            <li><a className={info} href={`mailto:${site.email}`}><Mail size={18} />{site.email}</a></li>
            <li><a className={info} href={site.github} target="_blank" rel="noreferrer"><GithubIcon size={18} />GitHub</a></li>
            <li><a className={info} href={site.telegram} target="_blank" rel="noreferrer"><Send size={18} />Telegram</a></li>
            <li className={info}><MapPin size={18} />{site.location}</li>
          </ul>
        </div>
        <form onSubmit={submit} noValidate className="space-y-5">
          <Field label="Name" {...bind("name")} />
          <Field label="Email" type="email" {...bind("email")} />
          <Field label="Message" area {...bind("message")} />
          <button type="submit" className="btn btn-primary">Send Message<Send size={16} /></button>
          <p className="text-xs text-muted">This opens your email app with the message pre-filled; nothing is sent to a server.</p>
          {sent && <p role="status" className="text-sm text-accent">Your email app should now be open. Press send there to deliver the message.</p>}
        </form>
      </div>
    </Section>
  );
}
