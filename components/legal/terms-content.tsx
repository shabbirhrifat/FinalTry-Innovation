import Link from "next/link";
import { legalDocuments } from "@/lib/legal";
import { serviceHref, services } from "@/lib/services";
import type { LegalSection } from "./LegalPage";

export const termsSections: readonly LegalSection[] = [
  {
    id: "introduction", title: "Introduction", body: <>
      <p>These Terms &amp; Conditions describe use of the FinalTry Innovations corporate website and related business communications. We are a software development company based in Cumilla, Bangladesh. We develop our own digital products and provide software development and related services for clients.</p>
    </>,
  },
  {
    id: "terms-scope", title: "Scope of These Terms", body: <>
      <p>These Terms apply to the corporate website and general website-related interactions. Project deliverables, fees, intellectual property, and support are governed by the applicable written proposal, quotation, statement of work, or agreement accepted by the parties.</p>
      <p>If an accepted project agreement conflicts with these website Terms, the project agreement governs that project, subject to applicable law.</p>
    </>,
  },
  {
    id: "acceptable-use", title: "Acceptable Website Use", body: <>
      <p>Use this website lawfully. You must not:</p>
      <ul>
        <li>Attempt unauthorized access to the website or its systems.</li>
        <li>Introduce harmful software or interfere with normal website operation.</li>
        <li>Use the site for fraud or submit misleading, abusive, or unauthorized information.</li>
        <li>Copy or misuse protected content without authorization or another lawful basis.</li>
        <li>Run automated activity that damages or disrupts the website.</li>
      </ul>
      <p>We may take proportionate measures to protect the site and its users against misuse.</p>
    </>,
  },
  {
    id: "services", title: "Our Services", body: <>
      <p>Our areas of work include:</p>
      <ul>
        {services.map(({ title, slug }) => <li key={slug}><Link href={serviceHref(slug)}>{title}</Link></li>)}
      </ul>
      <p>Website descriptions explain our general capabilities. The accepted project agreement defines the scope, functionality, specifications, and deliverables for commissioned work.</p>
    </>,
  },
  {
    id: "inquiries-and-quotations", title: "Project Inquiries and Quotations", body: <>
      <p>Submitting an inquiry, requesting a quote, or discussing a project does not by itself create a binding agreement. A quote may depend on functional requirements, complexity, scope, delivery schedule, resources, third-party costs, and support needs.</p>
      <p>A project commitment arises through an appropriately accepted agreement or another legally valid arrangement.</p>
    </>,
  },
  {
    id: "scope-and-changes", title: "Project Scope and Change Requests", body: <>
      <p>The parties should document the scope before development begins. Additional features, substantial design changes, and new integrations may require a revised quotation, schedule, or milestones. Changes should be agreed in writing before the additional work proceeds.</p>
    </>,
  },
  {
    id: "payment-and-billing", title: "Payment and Billing", body: <>
      <p>Project fees, any advance payment, payment milestones, taxes, third-party charges, and billing arrangements are specified in the applicable agreement. Work outside the agreed scope may incur an agreed additional charge. Any suspension for overdue payment is subject to the agreement and applicable law.</p>
    </>,
  },
  {
    id: "client-responsibilities", title: "Client Responsibilities", body: <>
      <p>Clients should provide the agreed materials, access, information, decisions, and approvals needed for delivery. They should ensure that supplied materials can lawfully be used for the project. Incomplete requirements, delayed feedback, or unavailable systems can affect delivery. The project agreement allocates the parties' responsibilities.</p>
    </>,
  },
  {
    id: "delivery-and-acceptance", title: "Project Delivery and Acceptance", body: <>
      <p>The project agreement sets milestones, review periods, acceptance criteria, and handover arrangements. Approved scope changes, third-party dependencies, and delayed feedback can affect the schedule. General service information on this site does not establish a delivery deadline.</p>
    </>,
  },
  {
    id: "intellectual-property", title: "Intellectual Property Rights", body: <>
      <p>Original branding, text, designs, and other website materials may be protected by intellectual property law. Use those materials only as authorized or as permitted by law.</p>
      <p>Ownership and licensing for commissioned source code, designs, documentation, and other deliverables depend on the written project agreement. Pre-existing tools, reusable components, and third-party software remain subject to their applicable ownership and licensing terms.</p>
    </>,
  },
  {
    id: "confidentiality", title: "Confidentiality", body: <>
      <p>Business discussions and development work may involve confidential information. The parties should handle it according to applicable law and agreed confidentiality obligations. A separate non-disclosure agreement may be appropriate for a particular engagement.</p>
    </>,
  },
  {
    id: "third-party-software", title: "Third-Party Services and Software", body: <>
      <p>Commissioned projects may use hosting providers, APIs, software libraries, plugins, or payment providers if the scope requires them. Independent providers may have their own licensing, fees, and availability. The project agreement should allocate subscriptions, costs, integration duties, and maintenance responsibilities.</p>
      <p>FinalTry Innovations remains responsible for the obligations it expressly agrees to undertake.</p>
    </>,
  },
  {
    id: "maintenance-and-support", title: "Maintenance and Technical Support", body: <>
      <p>Post-launch support, maintenance, updates, and fixes may be available under an agreed support arrangement. The applicable agreement sets the scope, duration, availability, fees, and response expectations.</p>
    </>,
  },
  {
    id: "cancellation-and-refunds", title: "Cancellation, Termination, and Refunds", body: <>
      <p>Cancellation, termination, and refund eligibility depend on the applicable agreement, work completed, approved expenses, and legal requirements. The parties should set out any project-specific arrangements in writing. Mandatory consumer and other legal rights continue to apply.</p>
    </>,
  },
  {
    id: "portfolio-references", title: "Portfolio and Client Project References", body: <>
      <p>FinalTry Innovations may showcase its own products and client projects where the use is appropriately authorized or otherwise lawful. This can include names, logos, screenshots, and project descriptions. Confidential information and portfolio restrictions in project agreements must be respected.</p>
    </>,
  },
  {
    id: "website-availability", title: "Website Information and Availability", body: <>
      <p>We aim to keep the corporate site useful and current. Website content, services information, and external resources may change, and access can be interrupted. Obligations under an accepted project agreement and applicable law continue to apply.</p>
    </>,
  },
  {
    id: "limitation-of-liability", title: "Limitation of Liability", body: <>
      <p>Responsibility for losses, interruptions, or project claims depends on applicable law and any relevant agreement. Any lawful project-specific limitations should be agreed in the applicable agreement. These Terms leave intact liability and rights that cannot lawfully be excluded or waived.</p>
    </>,
  },
  {
    id: "force-majeure", title: "Force Majeure", body: <>
      <p>Subject to applicable law and the relevant agreement, events beyond a party's reasonable control may affect performance. Examples include natural disasters, major infrastructure failures, and government restrictions. The affected party should communicate relevant delays and take reasonable steps to manage the impact.</p>
    </>,
  },
  {
    id: "privacy", title: "Privacy and Personal Information", body: <>
      <p>Read our <Link href={legalDocuments.privacy.path}>Privacy Policy</Link> for information about the corporate website's inquiry form, how we use submissions, and how to make a privacy request.</p>
    </>,
  },
  {
    id: "governing-law-and-disputes", title: "Governing Law and Dispute Resolution", body: <>
      <p>The applicable laws of Bangladesh are intended to govern these website Terms, subject to mandatory rights and jurisdictional requirements. The parties should first seek to resolve business concerns through good-faith communication. Any project-specific dispute procedure depends on the relevant written agreement and applicable law.</p>
    </>,
  },
  {
    id: "terms-changes", title: "Changes to These Terms", body: <>
      <p>We may revise these Terms as the website, business practices, or applicable requirements change. The approved revision date appears on this page. A change to these website Terms does not automatically amend a signed project agreement.</p>
    </>,
  },
  {
    id: "contact-information", title: "Contact Information", body: <>
      <p>Contact FinalTry Innovations with questions about these Terms or an existing project agreement.</p>
    </>,
  },
];
