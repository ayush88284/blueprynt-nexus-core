import LegalPage from "@/components/LegalPage";
import { contact } from "@/data/site";

const Terms = () => (
  <LegalPage
    eyebrow="Legal"
    title="Terms *of* *Service*"
    updated="8 December 2026"
    intro={
      <p>
        These terms govern your use of the BLUEPRYNT website and set out the general basis on which we provide AI video, influencer marketing,
        digital marketing and automation services. Specific engagements are also governed by the proposal, statement of work or agreement we sign
        with you; where they differ, that signed document prevails.
      </p>
    }
    sections={[
      {
        id: "website",
        title: "Using this website",
        body: (
          <p>
            You may browse and share our website for lawful purposes. Please don't attempt to disrupt it, access areas that aren't public, or submit
            false or misleading information through our forms.
          </p>
        ),
      },
      {
        id: "engagements",
        title: "Engagements and scope",
        body: (
          <p>
            Every project starts with a written proposal or statement of work describing deliverables, timelines, fees and the number of revision
            rounds. Work outside that scope is quoted separately before we begin it.
          </p>
        ),
      },
      {
        id: "fees",
        title: "Fees and payment",
        body: (
          <ul>
            <li>Fees, payment milestones and taxes (including GST) are set out in your proposal or invoice.</li>
            <li>Unless agreed otherwise, invoices are payable within 15 days.</li>
            <li>Media spend and creator fees paid on your behalf are billed at cost or as agreed in writing.</li>
            <li>We may pause work on accounts that are overdue.</li>
          </ul>
        ),
      },
      {
        id: "client-responsibilities",
        title: "Your responsibilities",
        body: (
          <p>
            You agree to provide timely feedback, approvals and the brand assets we need, and confirm you have the rights to any material you give us.
            You are responsible for the accuracy of product claims, pricing and offers that appear in approved creative.
          </p>
        ),
      },
      {
        id: "ip",
        title: "Intellectual property",
        body: (
          <>
            <p>
              On full payment, you own the final deliverables created specifically for you. We keep ownership of our pre-existing tools, templates,
              workflows and know-how, and grant you a licence to use any that are embedded in your deliverables.
            </p>
            <p>
              Creator content is licensed for the usage period and channels agreed with the creator. Third-party assets (music, stock, fonts) are
              licensed on their own terms.
            </p>
            <p>Unless you ask us not to, we may show completed work and headline results in our portfolio.</p>
          </>
        ),
      },
      {
        id: "ai-content",
        title: "AI-generated content",
        body: (
          <p>
            We use AI tools as part of our production process. All AI-assisted creative is reviewed by our team and shared with you for approval
            before publication. We do not use your confidential data to train third-party models.
          </p>
        ),
      },
      {
        id: "results",
        title: "Results",
        body: (
          <p>
            We commit to the work, process and reporting described in your agreement. Marketing outcomes depend on factors outside our control, so
            past results and benchmarks shown on this website are illustrations, not guarantees.
          </p>
        ),
      },
      {
        id: "confidentiality",
        title: "Confidentiality",
        body: <p>Both sides will keep the other's non-public business information confidential and use it only for the engagement.</p>,
      },
      {
        id: "liability",
        title: "Limitation of liability",
        body: (
          <p>
            To the extent permitted by law, our total liability for any engagement is limited to the fees you paid us for that engagement in the three
            months before the claim. Neither side is liable for indirect or consequential loss, including lost profits.
          </p>
        ),
      },
      {
        id: "termination",
        title: "Termination",
        body: (
          <p>
            Either side may end an engagement with 30 days' written notice, unless your agreement says otherwise. You pay for work completed and
            commitments made up to the end date.
          </p>
        ),
      },
      {
        id: "law",
        title: "Governing law",
        body: <p>These terms are governed by the laws of India, and the courts in Mumbai have exclusive jurisdiction.</p>,
      },
      {
        id: "contact",
        title: "Contact",
        body: (
          <p>
            Questions about these terms? Email <a href={`mailto:${contact.email}`}>{contact.email}</a> or call {contact.phones.join(" / ")}.
          </p>
        ),
      },
    ]}
  />
);

export default Terms;
