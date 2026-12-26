
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | MailPilot",
  description: "Read the terms and conditions for using MailPilot.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using MailPilot, you agree to these Terms of Service.",
      "If you do not agree with these terms, please do not use the service.",
    ],
  },
  {
    title: "2. Description of Service",
    content: [
      "MailPilot is an AI-powered email automation platform.",
      "The service allows users to connect Gmail, upload documents, generate personalized email drafts using AI, review and edit drafts, and send approved emails through Gmail.",
      "Features may change, improve, or be discontinued over time.",
    ],
  },
  {
    title: "3. User Accounts",
    content: [
      "You must provide accurate information when creating or accessing an account.",
      "You are responsible for maintaining the security of your Google account and connected Gmail account.",
      "You are responsible for all activities performed through your account.",
    ],
  },
  {
    title: "4. Gmail Authorization and Email Sending",
    content: [
      "You must explicitly authorize Gmail access before MailPilot can send emails on your behalf.",
      "You are responsible for reviewing email recipients, subjects, message content, and attachments before approving an email.",
      "MailPilot sends emails only after your approval through the application's sending workflow.",
      "You must not use MailPilot to send spam, phishing messages, deceptive content, or unsolicited emails that violate applicable laws or Gmail policies.",
      "Email delivery depends on Google Gmail services and may be delayed, rejected, or fail.",
    ],
  },
  {
    title: "5. AI-Generated Content",
    content: [
      "MailPilot uses AI services to generate email drafts based on your instructions and uploaded documents.",
      "AI-generated content may contain inaccurate, incomplete, or misleading information.",
      "You are responsible for checking the accuracy, relevance, tone, recipients, and attachments of generated emails before sending.",
      "MailPilot does not guarantee that generated content will produce any particular outcome.",
    ],
  },
  {
    title: "6. Uploaded Documents and Intellectual Property",
    content: [
      "You retain ownership of documents and content that you upload.",
      "You confirm that you have the necessary rights and permissions to upload and process the content.",
      "You grant MailPilot permission to process and store your uploaded content only as necessary to provide the service.",
      "You must not upload content that infringes another person's rights or violates applicable laws.",
    ],
  },
  {
    title: "7. Acceptable Use",
    content: [
      "You must use MailPilot lawfully and responsibly.",
      "You must not attempt unauthorized access to the platform or another user's information.",
      "You must not interfere with the security, availability, or operation of the service.",
      "You must not use the platform for fraud, harassment, spam, phishing, or other harmful activities.",
    ],
  },
  {
    title: "8. Third-Party Services",
    content: [
      "MailPilot depends on third-party services including Google, Gemini AI, Cloudinary, Neon PostgreSQL, and Vercel.",
      "Your use of these third-party services may also be subject to their individual terms, policies, and availability.",
      "MailPilot is not responsible for outages, changes, or failures caused by third-party providers.",
    ],
  },
  {
    title: "9. Availability and Disclaimer",
    content: [
      "MailPilot is provided on an as-available basis.",
      "We do not guarantee uninterrupted service, error-free operation, or successful email delivery.",
      "To the extent permitted by applicable law, we disclaim warranties that are not expressly stated in these terms.",
    ],
  },
  {
    title: "10. Limitation of Liability",
    content: [
      "To the extent permitted by applicable law, MailPilot will not be liable for indirect, incidental, special, or consequential damages arising from the use of the service.",
      "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
    ],
  },
  {
    title: "11. Suspension and Termination",
    content: [
      "We may suspend or restrict access if an account violates these terms, creates security risks, or is used unlawfully.",
      "You may stop using MailPilot and revoke its Google account access at any time.",
    ],
  },
  {
    title: "12. Changes to These Terms",
    content: [
      "We may update these Terms of Service when the platform or applicable requirements change.",
      "Updated terms will be published on this page with a revised date.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#171717] px-5 py-16 text-white sm:px-8">
      <article className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[#c8a878]">
          MAILPILOT
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Terms of Service
        </h1>

        <p className="mt-3 text-sm text-neutral-400">
          Last updated: December 26, 2026
        </p>

        <p className="mt-8 leading-7 text-neutral-300">
          Welcome to MailPilot. These Terms of Service govern your
          access to and use of our AI-powered email automation platform.
          Please read them carefully before using the service.
        </p>

        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-lg font-semibold text-white">
                {section.title}
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-300">
                {section.content.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-10 border-t border-[#303030] pt-8">
          <h2 className="text-lg font-semibold">13. Contact Us</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-300">
            For questions about these Terms of Service, contact us at:
          </p>
          <p className="mt-2 text-sm text-[#c8a878]">
            shuhelahmed2531@gmai.com
          </p>
        </section>
      </article>
    </main>
  );
}
