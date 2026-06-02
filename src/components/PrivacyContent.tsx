import styles from "./PrivacyContent.module.css";

const LAST_UPDATED = "2 June 2026";

export default function PrivacyContent() {
  return (
    <article className={`container ${styles.article}`}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>// LEGAL</span>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.updated}>Last updated: {LAST_UPDATED}</p>
      </header>

      <div className={styles.body}>
        <p className={styles.lede}>
          Tchyaber (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates an
          independent tattoo studio based in Tbilisi, Georgia, and publishes the
          website at tchyaber.com. This policy explains what information we
          collect from website visitors, how we use it, and your rights
          regarding that information.
        </p>

        <h2>1. Information we collect</h2>
        <p>
          <strong>Server logs.</strong> When you visit this website, our hosting
          provider records standard technical information including IP address,
          browser type, referring URL, and timestamps. We use this only for site
          security, performance monitoring, and abuse prevention. Logs are
          retained for a limited period and then deleted.
        </p>
        <p>
          <strong>Direct contact.</strong> If you reach out via the channels
          listed in our contact section (Instagram, TikTok, Telegram, WhatsApp,
          Facebook, or email), the information you share is handled inside that
          platform&apos;s environment. We retain what you send us only for as
          long as needed to respond and arrange a booking.
        </p>
        <p>
          <strong>No cookies are set by this website.</strong> No analytics,
          tracking pixels, or third-party scripts are loaded at the user level.
        </p>

        <h2>2. Third-party services</h2>
        <p>
          Outbound links on this site connect to Instagram, TikTok, Telegram,
          WhatsApp, Facebook, and your email client. When you follow these
          links you leave our site and enter the third party&apos;s
          environment, governed by their own privacy policies. We don&apos;t
          share any data with these services beyond what you choose to send
          through them yourself.
        </p>

        <h2>3. Your rights</h2>
        <p>
          Under Georgia&apos;s Personal Data Protection Law and applicable
          international rules (including the EU GDPR where it applies), you
          have the right to:
        </p>
        <ul>
          <li>Request a copy of any personal data we hold about you</li>
          <li>Ask us to correct or delete information you&apos;ve sent us</li>
          <li>Withdraw consent for any future contact</li>
        </ul>
        <p>
          Send requests to <a href="mailto:ink@tchyaber.com">ink@tchyaber.com</a>
          {" "}— we&apos;ll respond within a reasonable time.
        </p>

        <h2>4. Children</h2>
        <p>
          This site and our services are not directed at children under 16. We
          do not knowingly collect data from minors. Tattoo services require
          clients to be 18 or older (or with verified parental consent where
          local law permits).
        </p>

        <h2>5. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The &quot;last
          updated&quot; date at the top of the page reflects the most recent
          change. Material changes will be highlighted in our contact channels.
        </p>

        <h2>6. Contact</h2>
        <p>
          For privacy questions or data requests:<br />
          <a href="mailto:ink@tchyaber.com">ink@tchyaber.com</a><br />
          Tchyaber Studio, Tbilisi, Georgia
        </p>

        <p className={styles.note}>
          /* This document is a working draft. Have a Georgian lawyer review
          before relying on it for compliance. */
        </p>
      </div>
    </article>
  );
}
