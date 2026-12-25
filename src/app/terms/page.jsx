import usePageMeta from "@/lib/usePageMeta";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";
import { site } from "@/lib/site";

export default function TermsPage() {
  usePageMeta({
    title: "Terms of Service",
    description: "The terms governing your use of the Global Nurse Mentor website and programs.",
  });
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of" highlight="Service" />
      <Section className="py-20 sm:py-24">
        <div className="prose-custom mx-auto max-w-2xl space-y-6 text-body">
          <p className="text-sm text-body/70">
            Last updated: {new Date().getFullYear()}
          </p>
          <p>
            By accessing or using the globalnursementor.ca website (the
            &ldquo;Site&rdquo;), you agree to these Terms of Service. If you do
            not agree, please do not use the Site. {site.name} provides this Site
            for informational and mentorship purposes.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Use of This Website
          </h2>
          <p>
            Content on the Site is provided for general information and
            mentorship guidance only. It is not professional medical, legal, or
            immigration advice. Outcomes &mdash; including exam results,
            licensure, and employment &mdash; depend on your individual effort,
            background, and circumstances. We make no guarantees of any specific
            result from our programs or the information on this Site.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Programs &amp; Enrollment
          </h2>
          <p>
            Batch sizes are limited and seats are offered subject to
            availability. Program fees are discussed personally after your
            inquiry to ensure they fit your situation; specific fees, schedules,
            and any refund policy are confirmed in writing at enrollment. Until a
            seat is confirmed in writing, submitting a reservation or
            registration request does not guarantee a place.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Intellectual Property
          </h2>
          <p>
            All content on this Site &mdash; including text, branding, images,
            and materials &mdash; is owned by {site.name} or its licensors and is
            protected by applicable laws. You may view and download material for
            your personal, non-commercial use. You may not copy, redistribute, or
            commercially exploit Site content without our written permission.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Acceptable Use
          </h2>
          <p>
            You agree not to misuse the Site or its forms &mdash; for example, by
            submitting false or fraudulent information, attempting to overload or
            disrupt the service, sending unsolicited communications, or using the
            forms to send abusive or spam content. We may block or limit access
            for any user who does so.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            External Links &amp; Third Parties
          </h2>
          <p>
            The Site may reference third-party services, examination bodies, or
            regulators. We are not responsible for the content, accuracy, or
            practices of any third-party website or service.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by law, {site.name} and its
            representatives are not liable for any direct, indirect, incidental,
            or consequential damages arising from your use of, or reliance on,
            the Site or its programs.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Changes to These Terms
          </h2>
          <p>
            We may update these Terms from time to time. Continued use of the
            Site after changes are posted constitutes acceptance of the revised
            Terms.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Governing Law
          </h2>
          <p>
            These Terms are governed by the laws of Canada and the province in
            which {site.name} operates, without regard to conflict-of-law
            principles.
          </p>

          <h2 className="font-display text-xl font-bold text-heading">
            Contact
          </h2>
          <p>
            Questions about these Terms? Email us at{" "}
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