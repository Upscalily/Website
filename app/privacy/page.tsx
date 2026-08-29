import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects and uses information submitted through this website.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="August 30, 2026">
      <h2>What we collect</h2>
      <p>
        When you use the contact form on this site, we ask for your name, email address, and any
        details you choose to share about your practice and your project. We don&rsquo;t collect
        anything else about you automatically.
      </p>

      <h2>How we use it</h2>
      <p>
        Information you submit is used solely to respond to your inquiry and, if you decide to
        move forward, to plan and deliver your project. We don&rsquo;t use it for anything else.
      </p>

      <h2>How it&rsquo;s stored</h2>
      <p>
        The contact form sends your message directly to our email inbox. We don&rsquo;t store
        submissions in a separate database, and we don&rsquo;t sell, rent or share your
        information with third parties.
      </p>

      <h2>Cookies &amp; tracking</h2>
      <p>
        This site uses Google Analytics (GA4) to understand how visitors find and use the site —
        for example, which pages are viewed and how visitors arrived here. Google Analytics sets
        cookies and collects information such as your approximate location, device and browser
        type, and pages visited. We don&rsquo;t use this data to identify you personally, and we
        don&rsquo;t use advertising trackers or sell data to third parties.
      </p>
      <p>
        Analytics only runs if you accept it in the cookie banner shown on your first visit. You
        can change your choice at any time by clearing your browser&rsquo;s site data for this
        domain, which will show the banner again. You can read Google&rsquo;s own privacy
        practices at{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          policies.google.com/privacy
        </a>
        .
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us what information we hold about you, or ask us to delete it, at any time by
        emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, we&rsquo;ll update this page and revise the date at the top.
      </p>
    </LegalPage>
  );
}
