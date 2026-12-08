import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { legalDocuments, legalPagesVisible } from "@/lib/legal";
import { serviceHref, services } from "@/lib/services";
import { company, contactPath, projectsPath, teamPath } from "@/lib/site";
import CompanySocialIcon, { companySocialPlatforms } from "./CompanySocialIcon";
import FooterEntrance from "./footer/FooterEntrance";
import styles from "./footer/Footer.module.css";
import { buttonVariants } from "./ui/button";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Projects", href: projectsPath },
  { label: "Our Team", href: teamPath },
  { label: "Contact Us", href: contactPath },
];

const serviceLinks = services.map(({ title, slug }) => ({
  label: title,
  href: serviceHref(slug),
}));

function FooterLinks({ title, links }: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={`Footer ${title} Navigation`}>
      <h2 className={styles.heading}>{title}</h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className={styles.navLink}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FooterBrand() {
  return (
    <div className={styles.brand}>
      <Link href="/" className={styles.logoLink}>
        <Image src="/assets/brand/companyLogo.svg" width={148} height={48} className={styles.logo} alt="FinalTry Innovations" />
      </Link>
      <p className={styles.description}>
        FinalTry Innovations is a software development company based in Cumilla, Bangladesh, specializing in Flutter mobile app development, web development, e-commerce solutions, and custom business software.
      </p>
      <ul className={styles.socials} aria-label="FinalTry Innovations social profiles">
        {companySocialPlatforms.map((label) => {
          const href = company.socials[label];
          return href && (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`FinalTry Innovations on ${label} (opens in a new tab)`}
                className={styles.socialLink}
              >
                <CompanySocialIcon platform={label} size={18} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FooterContact() {
  const [emailUser, emailDomain] = company.email.split("@");

  return (
    <section aria-labelledby="footer-contact-heading" className={styles.contact}>
      <h2 id="footer-contact-heading" className={styles.heading}>Get in Touch</h2>
      <address className={styles.address}>
        <ul>
          <li>
            <a className={styles.contactRow} href={`tel:${company.phone}`}>
              <Phone size={18} aria-hidden="true" />
              <span>{company.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a className={styles.contactRow} href={`mailto:${company.email}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{emailUser}<wbr />@{emailDomain}</span>
            </a>
          </li>
          <li className={styles.contactRow}>
            <MapPin size={18} aria-hidden="true" />
            <span>{company.locality}, {company.country}</span>
          </li>
        </ul>
      </address>
      <Link
        href={contactPath}
        className={buttonVariants({
          variant: "default",
          className: "group mt-3 min-h-11 gap-2 px-4 font-semibold text-slate-950",
        })}
      >
        Contact Us
        <ArrowRight size={16} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" aria-hidden="true" />
      </Link>
    </section>
  );
}

export default function Footer() {
  return (
    <footer id="aboutUs" className={styles.footer}>
      <div className={`${styles.container} mx-auto max-w-6xl 2xl:max-w-7xl`}>
        <FooterEntrance>
          <FooterBrand />
          <FooterLinks title="Company" links={companyLinks} />
          <FooterLinks title="Our Services" links={serviceLinks} />
          <FooterContact />
        </FooterEntrance>
        <div className={styles.bottom}>
          {legalPagesVisible && (
            <nav aria-label="Footer Legal Navigation" className={styles.legalNav}>
              <ul>
                {[legalDocuments.privacy, legalDocuments.terms].map(({ title, path }) => (
                  <li key={path}><Link href={path}>{title}</Link></li>
                ))}
              </ul>
            </nav>
          )}
          <p className={styles.copyright}>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
