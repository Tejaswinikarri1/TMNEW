import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms of Use | TM Digital",
  description: "The terms for using the TM Digital website, including enquiries, content and liability. Draft pending legal review.",
  path: "/terms",
});

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" path="/terms">
      <h2>Using this site</h2>
      <p>This website describes the services of TM Digital Zambia and TM Digital India. By using it you agree to these terms.</p>
      <h2>Information on the site</h2>
      <p>
        We aim to keep the information accurate, but it is general in nature. Descriptions of services are not an offer or a guarantee of results. Sales, leads, rankings, orders and returns depend on many factors outside our control.
      </p>
      <h2>Enquiries and engagements</h2>
      <p>Sending an enquiry does not create a contract. Any work is agreed in writing, including fees and, where relevant, advertising spend, which is separate from management fees unless the agreement says otherwise.</p>
      <h2>Marketplace work</h2>
      <p>India services run only with the restaurant's authorization and under each marketplace's rules. Restaurants remain responsible for food preparation, fulfilment, refunds, compensation and decisions that need restaurant-side authority.</p>
      <h2>Intellectual property</h2>
      <p>The content and design of this site belong to TM Digital or its licensors. Do not copy it without permission.</p>
      <h2>Limits of liability</h2>
      <p>[To be completed with legal advice for the jurisdictions the business operates in.]</p>
      <h2>Governing law</h2>
      <p>[To be completed by the business.]</p>
    </LegalPage>
  );
}
