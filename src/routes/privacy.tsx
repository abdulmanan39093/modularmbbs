import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";
import type { ReactNode } from "react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Modular MBBS" },
      { name: "description", content: "Privacy Policy for the Modular MBBS mobile application: what we collect, how we use it, how we share it, and your rights." },
      { property: "og:title", content: "Privacy Policy — Modular MBBS" },
      { property: "og:description", content: "How Modular MBBS collects, uses, stores, and shares information." },
      { property: "og:url", content: "/privacy" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Privacy,
});

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-2xl sm:text-3xl text-primary mt-12 mb-3">{children}</h2>;
}
function H3({ children }: { children: ReactNode }) {
  return <h3 className="font-semibold text-lg text-foreground mt-6 mb-2">{children}</h3>;
}
function P({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>;
}
function UL({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground mb-4 leading-relaxed">{children}</ul>;
}

function Privacy() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Effective date: July 29, 2026 · Last updated: July 29, 2026"
      />
      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16">
        <P>
          This Privacy Policy describes how Modular MBBS ("ModularMBBS," "we," "us," or "our")
          collects, uses, stores, and shares information when you use the Modular MBBS mobile
          application (the "App") available on Google Play and related services.
        </P>
        <P>By creating an account or using the App, you agree to this Privacy Policy. If you do not agree, please do not use the App.</P>

        <H2>1. Who we are</H2>
        <P>Modular MBBS is a medical exam preparation app for MBBS students. It provides study materials such as notes (PDFs), lecture videos, quizzes, flashcards, clinical/OSP content, progress tracking, and a leaderboard.</P>
        <UL>
          <li>App name: Modular MBBS</li>
          <li>Developer listing / brand: ModularMBBS</li>
          <li>Package name (Android): com.modularmbbs.app</li>
          <li>Support contact: <a href="mailto:abdul10761093174@gmail.com" className="text-accent hover:underline">abdul10761093174@gmail.com</a></li>
          <li>Support phone / WhatsApp: <a href="https://wa.me/923106078374" className="text-accent hover:underline">+92 310 6078374</a></li>
        </UL>
        <P>We process App data on our secure servers and trusted cloud infrastructure providers (for hosting, database, and file storage), as described below.</P>

        <H2>2. Information we collect</H2>
        <P>We collect information needed to operate accounts, deliver content, enforce access rules, and improve the App. We do not sell your personal information. We do not use third-party advertising SDKs, marketing trackers, or crash-analytics products in the App as currently built.</P>

        <H3>2.1 Information you provide</H3>
        <P>When you sign up or use the App, you may provide:</P>
        <UL>
          <li>Account and profile information: full name, email address, phone number, university, MBBS year (1–5), and selected course block(s)</li>
          <li>Optional referral code (if you enter one at signup)</li>
          <li>Support communications: messages you send to us by email, phone, or WhatsApp</li>
        </UL>
        <P><strong className="text-foreground">Authentication note:</strong> Modular MBBS uses email-based sign-in without a password. Access is tied to your registered email and device binding (see below). We issue a session token after successful login or signup; we do not store an App password for mobile users.</P>

        <H3>2.2 Device and session information</H3>
        <P>To protect accounts and limit multi-device misuse, the App collects and sends:</P>
        <UL>
          <li>A per-install device identifier (generated and stored on your device)</li>
          <li>Device model, operating system, and platform (Android / iOS)</li>
          <li>App build / version information</li>
          <li>A reinstall-stable hardware identifier where available (for example, Android ID or iOS identifierForVendor), used to recognize the same physical device after reinstall</li>
          <li>A session access token stored on your device so you can stay signed in</li>
        </UL>
        <P>Device registration is required for login and signup. Accounts may be limited to a maximum number of devices (configured by our administrators).</P>

        <H3>2.3 Study activity and performance data</H3>
        <P>When you use learning features, we may process:</P>
        <UL>
          <li>Quiz and past-paper answers and results (including correctness for scoring)</li>
          <li>First-attempt and related MCQ progress used for stats and points</li>
          <li>Daily study activity signals (for example, MCQ activity and qualification events related to notes/lectures) used for streaks and progress summaries</li>
          <li>Leaderboard information derived from your display name and scores (shown to other users of the App within the relevant block/context)</li>
        </UL>

        <H3>2.4 Information stored on your device</H3>
        <P>The App may store locally on your device (for example via on-device storage or cache):</P>
        <UL>
          <li>Cached profile / session data and access token</li>
          <li>Local quiz progress, bookmarks, and mistake lists</li>
          <li>Selected year/block preferences and notification "seen" state</li>
          <li>Temporary caches of PDFs, media, or other study content for offline/performance use</li>
        </UL>
        <P>Clearing App data, uninstalling the App, or logging out may remove some or all local data.</P>

        <H3>2.5 Account status and access entitlements</H3>
        <P>Administrators may maintain and update:</P>
        <UL>
          <li>Account status (for example, enabled or disabled)</li>
          <li>Access start and end dates</li>
          <li>Content tier (for example, demo or premium)</li>
          <li>Assigned blocks and content access grants</li>
        </UL>
        <P><strong className="text-foreground">Payments:</strong> Modular MBBS does not currently process payments through Google Play Billing or in-app purchases inside the App. Premium or extended access, if offered, is managed by administrators (for example, after an external arrangement). We do not collect card or Google Play purchase details in the App.</P>

        <H3>2.6 Information we do not intentionally collect</H3>
        <UL>
          <li>Precise location / GPS tracking</li>
          <li>Contacts, calendar, or microphone data</li>
          <li>Advertising identifiers for ads (we do not show third-party ads in the App as currently built)</li>
          <li>Biometric data</li>
        </UL>

        <H2>3. How we use information</H2>
        <P>We use the information described above to:</P>
        <UL>
          <li>Create and authenticate accounts and keep sessions secure</li>
          <li>Bind accounts to authorized devices and prevent unauthorized sharing</li>
          <li>Provide and personalize study content, blocks, and entitlements</li>
          <li>Score quizzes, maintain progress/stats, streaks, and leaderboards</li>
          <li>Deliver in-app announcements/offers configured by administrators</li>
          <li>Respond to support requests</li>
          <li>Maintain, secure, troubleshoot, and improve the App and backend</li>
          <li>Enforce our Terms &amp; Conditions and protect content against misuse</li>
          <li>Comply with legal obligations where applicable</li>
        </UL>

        <H2>4. How we share information</H2>
        <P>We do not sell personal information. We share information only as needed to operate the App.</P>

        <H3>4.1 Service providers / infrastructure</H3>
        <UL>
          <li>Hosted backend / cloud hosting provider (API): processes App API requests (login, content, quizzes, stats)</li>
          <li>Supabase: stores account, device, access, activity, and related database records</li>
          <li>Cloudflare R2 (object storage): stores study media such as PDFs/videos and serves them via secure links</li>
          <li>Hosting / CDN network providers: deliver App API and media reliably</li>
        </UL>
        <P>These providers process data on our behalf under their own security and privacy practices.</P>

        <H3>4.2 Other users (leaderboard)</H3>
        <P>If you participate in quizzes that contribute to rankings, your display name and score-related metrics may be visible to other App users on the leaderboard.</P>

        <H3>4.3 Embedded video platforms</H3>
        <P>Some lecture/clinical videos may play via embedded players (for example, YouTube or Vimeo). When you watch such content, those platforms may collect data according to their own privacy policies (such as network/device information needed for playback).</P>

        <H3>4.4 Support channels you choose</H3>
        <P>If you contact us via WhatsApp, email, or phone, that communication is processed through those channels under their respective terms.</P>

        <H3>4.5 Legal and safety</H3>
        <P>We may disclose information if required by law, legal process, or to protect the rights, safety, or integrity of users, the App, or others.</P>

        <H2>5. Data retention</H2>
        <P>We retain personal and account data for as long as your account remains active and as needed to:</P>
        <UL>
          <li>Provide the App and access entitlements</li>
          <li>Maintain study/leaderboard history</li>
          <li>Meet operational, security, and legal requirements</li>
        </UL>
        <P>Local caches and progress on your device may remain until cleared, overwritten, or removed by uninstall/logout.</P>
        <P>If you request account deletion (see Section 9), we will delete or anonymize personal account data within a reasonable period, except where we must retain limited records for security, dispute resolution, fraud prevention, or legal compliance (for example, truncated logs or financial/admin records if any exist outside the App).</P>

        <H2>6. Security</H2>
        <P>We take reasonable administrative, technical, and organizational measures to protect information, including:</P>
        <UL>
          <li>Encrypted transport (HTTPS) between the App and our backend</li>
          <li>Session tokens for authenticated API access</li>
          <li>Device binding to reduce credential sharing</li>
          <li>Restricted admin access to operational dashboards</li>
          <li>Secure storage of media with time-limited access links where applicable</li>
        </UL>
        <P>No method of transmission or storage is 100% secure. Please protect your device and do not share your account email or device in ways that allow unauthorized access.</P>

        <H2>7. Children's privacy</H2>
        <P>Modular MBBS is designed for MBBS medical students and similar adult learners. It is not directed at children under 13, and we do not knowingly collect personal information from children under 13.</P>
        <P>If you believe a child under 13 has provided us personal information, contact us at <a href="mailto:abdul10761093174@gmail.com" className="text-accent hover:underline">abdul10761093174@gmail.com</a>. We will take reasonable steps to delete such information.</P>
        <P>If you are under the age of digital consent in your country (or under 18 where applicable) and local law requires parental/guardian permission, please use the App only with appropriate consent.</P>

        <H2>8. Permissions and on-device access</H2>
        <P>Depending on your Android version and App build, the App may request or use:</P>
        <UL>
          <li>Internet: required to sign in, sync content, submit quizzes, and load media</li>
          <li>Storage / file access: used to cache study files (such as PDFs) for viewing and performance</li>
        </UL>
        <P>The App does not require camera access for core features as currently built. In-app "notifications" shown in the App are content messages fetched from our servers; they are not a substitute for system push-notification marketing unless separately introduced and disclosed later.</P>

        <H2>9. Your rights and choices</H2>
        <P>Subject to applicable law, you may:</P>
        <UL>
          <li>Access / correct your profile details by contacting support (profile editing in-app may be limited; some fields are set at signup or by administrators)</li>
          <li>Request deletion of your account and associated personal data by emailing <a href="mailto:abdul10761093174@gmail.com" className="text-accent hover:underline">abdul10761093174@gmail.com</a> with the subject line "Account Deletion Request" and the email address used in the App</li>
          <li>Log out to remove the active session token from the device</li>
          <li>Uninstall the App to remove local App data from your device</li>
          <li>Contact support for help regarding access windows, disabled accounts, or device limits</li>
        </UL>
        <P>We may need to verify your identity (for example, confirming ownership of the registered email) before fulfilling requests.</P>

        <H2>10. International processing</H2>
        <P>Your information may be processed and stored on servers operated by our infrastructure providers (for example, database and object storage regions chosen for our deployment). By using the App, you understand that your information may be transferred to and processed in countries other than your own, where data protection rules may differ.</P>

        <H2>11. Changes to this Privacy Policy</H2>
        <P>We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date above. Material changes may also be communicated in the App, on our website, or by email where appropriate. Continued use of the App after updates means you accept the revised Policy, except where applicable law requires additional consent.</P>

        <H2>12. Contact us</H2>
        <P>For privacy questions, data access/correction/deletion requests, or support:</P>
        <UL>
          <li>Email: <a href="mailto:abdul10761093174@gmail.com" className="text-accent hover:underline">abdul10761093174@gmail.com</a></li>
          <li>Phone / WhatsApp: <a href="https://wa.me/923106078374" className="text-accent hover:underline">+92 310 6078374</a></li>
          <li>App: Settings → Help &amp; Support</li>
        </UL>
        <P>We typically aim to respond within about 24 hours, depending on volume.</P>

        <H2>13. Google Play Data Safety alignment (summary)</H2>
        <P>For transparency with Google Play users:</P>
        <UL>
          <li>Account info: Collected (name, email, phone, university, year)</li>
          <li>App activity: Collected (quiz results, progress/stats, leaderboard)</li>
          <li>Device or other IDs: Collected (device ID / hardware binding, session token)</li>
          <li>Location: Not collected</li>
          <li>Photos / videos from camera: Not collected for core features</li>
          <li>Ads: Not used</li>
          <li>Analytics / crash SDK: Not used in current App build</li>
          <li>Data sold: No — we do not sell personal data</li>
          <li>Data shared: Shared with infrastructure providers and, for leaderboard, other users (display name/scores); embedded video platforms when you play their content</li>
          <li>Deletion: Available via support email request (subject: "Account Deletion Request")</li>
        </UL>
        <P>If our practices change (for example, adding analytics, ads, or Google Play Billing), we will update this Policy and Play Console disclosures accordingly.</P>
      </article>
    </PageShell>
  );
}
