import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Privacy Policy | Vegas Night Attractions';
  }, []);

  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-vegas-black text-white">
      <div className="relative bg-vegas-surface border-b border-white/10 py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/5 to-neon-cyan/5" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-neon-pink transition-colors mb-8">
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <h1 className="font-display text-5xl sm:text-6xl text-white mb-4">
            PRIVACY <span className="text-neon-cyan neon-glow-cyan">POLICY</span>
          </h1>
          <p className="text-white/50 text-sm">Last updated: January 1, {year}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 prose-invert">
        {[
          {
            title: '1. Information We Collect',
            body: `Vegas Night Attractions does not collect personal information beyond standard web analytics.
            We use analytics tools (such as Google Analytics 4) to understand site traffic and user behavior.
            This data is anonymized and used solely to improve our content and user experience.`,
          },
          {
            title: '2. Cookies',
            body: `Our website may use cookies to enhance your browsing experience. Analytics providers
            may set cookies to track aggregated usage patterns. You can disable cookies in your browser
            settings at any time without affecting your ability to use this site.`,
          },
          {
            title: '3. Affiliate Links',
            body: `Some links on this site are affiliate links. When you click an affiliate link and
            make a purchase, we may receive a small commission. Affiliate partners (e.g., Viator,
            GetYourGuide) have their own privacy policies governing data collected during booking.`,
          },
          {
            title: '4. Third-Party Services',
            body: `We embed third-party widgets (such as Stay22 hotel search) which may collect data
            according to their own privacy policies. We do not control third-party data collection.`,
          },
          {
            title: '5. Data Retention',
            body: `We do not store personal data on our servers. Any data collected by analytics
            providers is retained according to their own policies.`,
          },
          {
            title: '6. Your Rights',
            body: `Depending on your location, you may have rights to access, correct, or delete
            personal data held about you. Contact us at info@vegasnightattractions.com to
            make any such request.`,
          },
          {
            title: '7. Changes to This Policy',
            body: `We may update this Privacy Policy from time to time. Changes will be reflected
            by updating the "Last updated" date above. Continued use of the site after changes
            constitutes acceptance of the updated policy.`,
          },
          {
            title: '8. Contact',
            body: `Questions about this policy? Email us at info@vegasnightattractions.com.`,
          },
        ].map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl text-white mb-3">{section.title}</h2>
            <p className="text-white/70 leading-relaxed whitespace-pre-line">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
