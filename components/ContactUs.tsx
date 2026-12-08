import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/site";
import CompanySocialIcon, { companySocialPlatforms } from "./CompanySocialIcon";
import SectionHeader from "./SectionHeader";
import TeamEntrance from "./TeamEntrance";
import ContactForm from "./form/ContactForm";
import styles from "./ContactUs.module.css";

const contactMethods = [
  { label: "Email Us", icon: Mail, value: company.email, href: `mailto:${company.email}` },
  { label: "Call Us", icon: Phone, value: company.phoneDisplay, href: `tel:${company.phone}` },
  { label: "Our Location", icon: MapPin, value: `${company.locality}, ${company.country}` },
];

function ContactInformation() {
  return (
    <section className={`${styles.panel} ${styles.information}`} aria-labelledby="contact-information-heading" data-team-reveal>
      <p className={styles.eyebrow}>GET IN TOUCH</p>
      <h2 id="contact-information-heading">Let&apos;s Talk About Your Project.</h2>
      <p className={styles.description}>
        Whether you have a new product idea, need a business website, or want to improve existing software, we would love to hear from you.
      </p>
      <address className={styles.address}>
        <ul role="list">
          {contactMethods.map(({ label, icon: Icon, value, href }) => (
            <li className={styles.contactMethod} key={label}>
              <span className={styles.methodIcon} aria-hidden="true"><Icon size={19} /></span>
              <div>
                <p className={styles.methodLabel}>{label}</p>
                {href ? <a href={href} className={styles.methodLink}>{value}</a> : <p>{value}</p>}
              </div>
            </li>
          ))}
        </ul>
      </address>
      <div className={styles.connect}>
        <h3>Connect With Us</h3>
        <ul role="list" aria-label="Company social profiles">
          {companySocialPlatforms.map((label) => {
            const href = company.socials[label];
            return href.startsWith("https://") && (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${company.name} on ${label} (opens in a new tab)`}>
                  <CompanySocialIcon platform={label} size={16} />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function ContactUs() {
  return (
    <div className={styles.contact} id="contact">
      <TeamEntrance>
        <div className={styles.header} data-team-reveal>
          <SectionHeader
            headingLevel="h1"
            id="contact-heading"
            eyebrow="LET'S CONNECT"
            title="Contact FinalTry Innovations"
            highlight="FinalTry Innovations"
            description="Have a project in mind? Share your ideas, goals, and requirements with our team. Let's build the right digital solution for your business."
          />
        </div>
        <div className={styles.panels}>
          <section className={`${styles.panel} ${styles.inquiry}`} aria-labelledby="contact-inquiry-heading" data-team-reveal>
            <h2 id="contact-inquiry-heading">Tell Us About Your Project</h2>
            <p className={styles.description}>
              Share your project requirements, goals, and ideas so we can understand what you need.
            </p>
            <ContactForm />
          </section>
          <ContactInformation />
        </div>
      </TeamEntrance>
    </div>
  );
}
