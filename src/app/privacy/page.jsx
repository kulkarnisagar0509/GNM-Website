import usePageMeta from "@/lib/usePageMeta";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";
import { site } from "@/lib/site";

export default function PrivacyPage() {
  usePageMeta({
    title: "Privacy Policy",
    description: "How Global Nurse Mentor collects, uses, and protects your information.",
  });
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" highlight="Policy" />
      <Section className="py-20 sm:py-24">
        <div className="prose-custom mx-auto max-w-2xl space-y-6 text-body">
          <p className="text-sm text-body/70">
            Last updated: {new Date().getFullYear()}
          </p>
          <p>
            {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
            privacy. This policy explains what information we collect through the
            globalnursementor.ca website, how we use it, and the choices you
            have. We are based in Canada and operate this site for informational
            and mentorship purposes.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Information We Collect
          </h2>
          <p>
            We only collect the information you choose to give us through our
            forms. When you register for a webinar, reserve a seat, submit the
            contact form, or subscribe to our newsletter, we may receive your
            name, email address, phone number, country, program of interest,
            preferred intake, number of seats, and any message or notes you
            include. For newsletter subscriptions we collect only your email
            address.
          </p>
          <p>
            We do not use advertising trackers, analytics cookies, or
            third-party advertising networks on this website. The site is served
            over HTTPS, and no persistent login or account system is used.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            How We Use Your Information
          </h2>
          <p>
            We use the information you submit to respond to your enquiry, share
            details about upcoming webinars and program batches, and provide the
            mentorship guidance you requested. Your submission is delivered by
            email to the site owner through our secure (SMTP) email provider so
            our team can follow up with you.
          </p>
          <p>
            We never sell your personal information, and we do not share it with
            third parties for their own marketing. We only share what is
            necessary to operate the site and email infrastructure, or where
            required by law.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Data Retention &amp; Security
          </h2>
          <p>
            Inquiries are retained as email records held by the site owner for
            as long as needed to respond to you and for reasonable business
            record-keeping, after which they are deleted. The website itself
            does not store form submissions in a database. We protect
            transmissions with HTTPS and use authenticated SMTP for outbound
            email, but no method of transmission over the internet is fully
            secure.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Your Choices
          </h2>
          <p>
            You may choose not to share information with us by not submitting a
            form. You can request access to, correction of, or deletion of any
            personal information you have given us by emailing us at the address
            below. We will respond in accordance with applicable Canadian
            privacy law.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Children&rsquo;s Privacy
          </h2>
          <p>
            This website is not directed to children under 16, and we do not
            knowingly collect personal information from them. If you believe a
            minor has submitted information to us, please contact us so we can
            remove it.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Changes to This Policy
          </h2>
          <p>
            We may update this policy from time to time. Changes will be posted
            on this page with an updated revision date.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Contact
          </h2>
          <p>
            Questions about this privacy policy or your personal information?
            Email us at{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-primary underline"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}