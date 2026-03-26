import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terms of Service | Vegas Night Attractions';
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
            TERMS OF <span className="text-neon-gold">SERVICE</span>
          </h1>
          <p className="text-white/50 text-sm">Last updated: January 1, {year}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        {[
          {
            title: '1. Acceptance of Terms',
            body: `By accessing and using vegasnightattractions.site, you agree to be bound by these
            Terms of Service. If you do not agree, please discontinue use of this site.`,
          },
          {
            title: '2. Informational Purpose',
            body: `The content on this site is provided for informational and entertainment purposes only.
            Prices, hours, and availability of attractions may change without notice. Always verify
            details directly with attraction operators before booking.`,
          },
          {
            title: '3. Affiliate Relationships',
            body: `Some links on this site are affiliate links. We may earn a commission when you book
            through these links at no additional cost to you. We are not responsible for the products,
            services, or policies of third-party providers.`,
          },
          {
            title: '4. No Warranties',
            body: `This site is provided "as is" without warranties of any kind, express or implied.
            We make no guarantee that information is accurate, complete, or current.`,
          },
          {
            title: '5. Limitation of Liability',
            body: `Vegas Night Attractions shall not be liable for any damages arising from your use
            of this site or reliance on its content, including but not limited to indirect, incidental,
            or consequential damages.`,
          },
          {
            title: '6. Third-Party Sites',
            body: `Links to third-party websites are provided for convenience. We have no control over
            and assume no responsibility for the content or practices of any third-party sites.`,
          },
          {
            title: '7. Intellectual Property',
            body: `All content on this site, including text, images, and design, is owned by or licensed
            to Vegas Night Attractions and may not be reproduced without written permission.`,
          },
          {
            title: '8. Changes to Terms',
            body: `We reserve the right to modify these terms at any time. Continued use of the site
            following changes constitutes acceptance of the updated terms.`,
          },
          {
            title: '9. Governing Law',
            body: `These terms are governed by the laws of the State of Nevada, USA, without regard
            to conflict of law provisions.`,
          },
          {
            title: '10. Contact',
            body: `Questions about these terms? Email info@vegasnightattractions.com.`,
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
