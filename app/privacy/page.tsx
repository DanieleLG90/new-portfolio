import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <Link
          href="Contact"
          className="text-sm font-bold underline hover:opacity-80 transition-opacity"
        >
          ← Back to portfolio
        </Link>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm opacity-75">Last updated: December 2026</p>
      </div>

      <section className="space-y-3 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold">1. Data Controller</h2>
        <p>
          Personal data submitted through this portfolio contact form is handled by{" "}
          <strong>Daniele Lorenzo Giacomazzi</strong>. You can reach out regarding privacy
          requests at <strong>giacomazzi06@gmail.com</strong>.
        </p>
      </section>

      <section className="space-y-3 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold">2. Data Collected &amp; Purpose</h2>
        <p>
          When you submit the contact form, we collect your <strong>name</strong>,{" "}
          <strong>email address</strong>, optional <strong>subject</strong>, and{" "}
          <strong>message</strong>. These details are used solely to read and reply to
          your inquiry. They are not used for marketing newsletters or automated
          profiling.
        </p>
      </section>

      <section className="space-y-3 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold">3. Processing &amp; Service Providers</h2>
        <p>
          Form submissions are processed through our web hosting provider (Vercel) and
          delivered via email using Resend strictly for communication purposes.
        </p>
      </section>

      <section className="space-y-3 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold">4. Retention &amp; Your Rights</h2>
        <p>
          Correspondence is kept only for as long as needed to handle your request or
          ongoing communication. Under applicable data protection laws (such as GDPR),
          you may request access, correction, or deletion of your data at any time by
          contacting the address above.
        </p>
      </section>
    </main>
  );
}