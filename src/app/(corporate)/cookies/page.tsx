import { LegalPage } from "@/components/LegalPage";
import { CookiePreferencesButton } from "@/components/ConsentBanner";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cookie Policy | TM Digital",
  description: "Which cookies and browser storage the TM Digital website uses, and how to change your choice.",
  path: "/cookies",
});

export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy" path="/cookies">
      <h2>Essential storage</h2>
      <p>The site stores your cookie choice in your browser so we do not ask on every visit. The enquiry form may use Cloudflare Turnstile to tell people from bots, which can set a short-lived technical cookie.</p>
      <h2>Analytics cookies</h2>
      <p>If you accept, we load Google Analytics to count visits and see which pages and links are used. We do not send names, email addresses or phone numbers to analytics. Nothing loads until you accept.</p>
      <h2>Change your choice</h2>
      <p>
        <CookiePreferencesButton className="link-quiet" />
      </p>
      <p>Choosing essential only does not remove cookies already set. You can clear them in your browser settings.</p>
    </LegalPage>
  );
}
