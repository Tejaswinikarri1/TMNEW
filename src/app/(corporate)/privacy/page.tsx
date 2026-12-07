import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { PRIVACY_VERSION } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy | TM Digital",
  description: "How TM Digital collects, uses and protects information submitted through this website.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy">
      <p className="t-small">Policy version {PRIVACY_VERSION}</p>
      <h2>What we collect</h2>
      <p>
        When you send an enquiry we collect the details in the form: your name, business name, email address, phone number, location, the services you are interested in, and the description you write.
        For India enquiries we also collect the number of outlets and any marketplace listing links you add. For Zambia enquiries we may also collect industry, website, social links and a budget range.
      </p>
      <p>We do not ask for passwords, marketplace login details, payment card numbers or identity documents. Please do not send them through the form.</p>
      <h2>Why we use it</h2>
      <p>We use these details to reply to your request and to prepare the audit or proposal you asked about. We do not sell them.</p>
      <h2>Who receives it</h2>
      <p>
        Enquiries go to the TM Digital team for the market you chose. We use service providers to store enquiries, send email and protect the forms from spam. They process data for us and for no other purpose.
      </p>
      <h2>How long we keep it</h2>
      <p>[Retention period to be set by the business.] After that period we delete or anonymize enquiry records.</p>
      <h2>Analytics and cookies</h2>
      <p>Analytics cookies load only if you accept them in the cookie notice. You can change your choice at any time with Cookie Preferences in the footer. See the Cookie Policy for details.</p>
      <h2>Your rights</h2>
      <p>
        You can ask us to show, correct or delete the information we hold about you. [Contact route to be added once the business confirms it.] Rights differ by country, and the business should have this section reviewed for Zambia and India.
      </p>
      <h2>Security</h2>
      <p>The site uses encrypted connections. Enquiries are stored with access limited to authorized staff.</p>
      <h2>Changes</h2>
      <p>We will update this page when the policy changes and change the version shown above.</p>
    </LegalPage>
  );
}
