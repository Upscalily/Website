import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply to working with ${site.name}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="August 26, 2026">
      <h2>Services</h2>
      <p>
        Upscalily offers two services: a new website build for practitioners who don&rsquo;t
        currently have one, and a redesign of an existing website. Current pricing, scope and
        turnaround for each are described on this site and confirmed with you directly before any
        work begins.
      </p>

      <h2>Timelines</h2>
      <p>
        The 3–5 working day delivery estimate applies from the point a project officially kicks
        off — meaning we have what we need from you to start (your details, any existing content
        or branding, and confirmation to proceed) — not from your first message to us.
      </p>

      <h2>Content &amp; ownership</h2>
      <p>
        You own the content you provide us — text, images, branding and existing materials. Once
        a project is paid for in full, you own the finished website built for you.
      </p>

      <h2>Hosting &amp; domains</h2>
      <p>
        Where hosting setup is included, we configure it on your behalf using accounts and
        services you control. Ongoing hosting or domain costs, where applicable, are your
        responsibility as the account holder.
      </p>

      <h2>Communication</h2>
      <p>
        Upscalily is an independent studio operated by one person. You&rsquo;ll be working
        directly with that person for the length of your project.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        If these terms change, we&rsquo;ll update this page and revise the date at the top. For
        any questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
