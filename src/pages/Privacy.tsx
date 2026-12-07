import LegalPage from "@/components/LegalPage";
import { contact } from "@/data/site";

const Privacy = () => (
  <LegalPage
    eyebrow="Legal"
    title="Privacy *Policy*"
    updated="8 December 2026"
    intro={
      <p>
        This policy explains how BLUEPRYNT ("we", "us") collects, uses and protects personal data when you visit our website, contact us,
        submit a brand enquiry or register as a creator. We process personal data in line with India's Digital Personal Data Protection Act,
        2023 and the Information Technology Act, 2000.
      </p>
    }
    sections={[
      {
        id: "data-we-collect",
        title: "Data we collect",
        body: (
          <>
            <p>We only collect what we need to respond to you and deliver our services:</p>
            <ul>
              <li><strong>Contact and enquiry forms:</strong> name, email, phone number, company, role, the services you're interested in, budget and timeline, and anything you choose to tell us in free-text fields.</li>
              <li><strong>Creator registration:</strong> name, email, phone, city, social handles and profile links, follower range, content niches, languages, indicative rates and any notes you add.</li>
              <li><strong>Usage data:</strong> basic technical information such as browser type, device and pages visited, collected through standard server logs.</li>
            </ul>
          </>
        ),
      },
      {
        id: "how-we-use",
        title: "How we use your data",
        body: (
          <ul>
            <li>To reply to your message or enquiry and prepare proposals.</li>
            <li>To match creators with suitable brand campaigns and contact them about opportunities.</li>
            <li>To deliver, manage and invoice the services we provide.</li>
            <li>To keep our website secure and understand how it is used.</li>
          </ul>
        ),
      },
      {
        id: "legal-basis",
        title: "Consent and legal basis",
        body: (
          <p>
            We process the data you submit on the basis of your consent, given when you submit a form, and for the legitimate purpose of responding to
            your request. You can withdraw consent at any time by writing to us; this won't affect processing that has already taken place.
          </p>
        ),
      },
      {
        id: "sharing",
        title: "Sharing",
        body: (
          <>
            <p>We do not sell personal data. We share it only:</p>
            <ul>
              <li>With service providers who host and operate our website and database (for example, our cloud database provider), under contracts that require them to protect it.</li>
              <li>For creators, with a brand partner when proposing you for a campaign, sharing only the profile details relevant to that campaign.</li>
              <li>Where required by law, regulation or a valid order of a court or authority.</li>
            </ul>
          </>
        ),
      },
      {
        id: "retention",
        title: "Retention",
        body: (
          <p>
            We keep enquiry and contact data for as long as needed to respond and for up to 24 months afterwards for follow-up, unless you ask us to
            delete it sooner. Creator profiles are kept while you remain part of our network. Records we must keep for tax or legal reasons are kept for
            the period the law requires.
          </p>
        ),
      },
      {
        id: "security",
        title: "Security",
        body: (
          <p>
            Form submissions are sent over encrypted connections (HTTPS) and stored in a database protected by access controls; the public website can
            write new submissions but cannot read them. Access is limited to BLUEPRYNT team members who need it.
          </p>
        ),
      },
      {
        id: "your-rights",
        title: "Your rights",
        body: (
          <>
            <p>You can ask us to:</p>
            <ul>
              <li>Tell you what personal data we hold about you and how it is used.</li>
              <li>Correct or update inaccurate data.</li>
              <li>Erase your data, or withdraw consent for future processing.</li>
              <li>Nominate another person to exercise these rights on your behalf.</li>
            </ul>
            <p>
              Email <a href={`mailto:${contact.email}`}>{contact.email}</a> and we will respond within 30 days.
            </p>
          </>
        ),
      },
      {
        id: "cookies",
        title: "Cookies",
        body: (
          <p>
            Our website uses only the storage needed for it to work. We do not use advertising cookies. If we add analytics in future, we will update
            this policy.
          </p>
        ),
      },
      {
        id: "contact",
        title: "Contact and grievances",
        body: (
          <p>
            For any privacy question or grievance, contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a> or call{" "}
            {contact.phones.join(" / ")}. BLUEPRYNT, {contact.city}. We may update this policy from time to time; the date at the top shows the latest
            version.
          </p>
        ),
      },
    ]}
  />
);

export default Privacy;
