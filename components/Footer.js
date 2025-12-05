'use client';

const footerLinks = [
  { heading: 'Studio', items: ['Vision', 'Roadmap', 'Pricing', 'Partners'] },
  { heading: 'Resources', items: ['Docs', 'Tutorials', 'Community', 'Support'] },
  { heading: 'Legal', items: ['Privacy', 'Terms', 'Content Policy', 'Accessibility'] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <span className="footer__logo">NextGen Studio</span>
        <p>
          Unified creative suite to orchestrate storytelling across video, images, music, and prompt
          engineering.
        </p>
      </div>
      <div className="footer__links">
        {footerLinks.map((group) => (
          <div key={group.heading} className="footer__column">
            <h4>{group.heading}</h4>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__meta">
        <span>© {new Date().getFullYear()} NextGen Studio. Crafted for future storytellers.</span>
        <div className="footer__socials">
          <span>Twitter</span>
          <span>LinkedIn</span>
          <span>Discord</span>
        </div>
      </div>
    </footer>
  );
}

