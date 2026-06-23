import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOGO_URL } from '../data/pageAssets';
import '../styles/components/Footer.css';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          <div className="footer__logo">
            <Link to="/" className="nav-interactive" aria-label="Nature4Health – Home">
              <img src={LOGO_URL} alt="Nature4Health (N4H)" />
            </Link>
          </div>
          <p className="footer__tagline">
            Our health depends on the health of our planet
          </p>
        </div>

        <div className="footer__nav">
          <div className="footer__nav-column">
            <h4 className="footer__nav-title">Our work</h4>
            <ul className="footer__nav-list">
              <li><Link to="/approach" className="footer__nav-link nav-interactive">Our Approach</Link></li>
              <li><Link to="/phase1" className="footer__nav-link nav-interactive">Phase I</Link></li>
              <li><Link to="/phase2" className="footer__nav-link nav-interactive">Phase II</Link></li>
              <li><Link to="/eoi" className="footer__nav-link nav-interactive">Expression of Interest</Link></li>
            </ul>
          </div>

          <div className="footer__nav-column">
            <h4 className="footer__nav-title">About us</h4>
            <ul className="footer__nav-list">
              <li><Link to="/about" className="footer__nav-link nav-interactive">About</Link></li>
              <li><Link to="/governance" className="footer__nav-link nav-interactive">Governance</Link></li>
              <li><Link to="/contact-us" className="footer__nav-link nav-interactive">Contact us</Link></li>
              <li><Link to="/join-us" className="footer__nav-link nav-interactive">Join us</Link></li>
            </ul>
          </div>

          <div className="footer__nav-column">
            <h4 className="footer__nav-title">Stay informed</h4>
            <ul className="footer__nav-list">
              <li><Link to="/resources/news" className="footer__nav-link nav-interactive">News &amp; Events</Link></li>
              <li><Link to="/blog" className="footer__nav-link nav-interactive">Blog</Link></li>
              <li><Link to="/webinars" className="footer__nav-link nav-interactive">Webinars</Link></li>
              <li><Link to="/resources/scoping-guide" className="footer__nav-link nav-interactive">Scoping Guide</Link></li>
            </ul>
          </div>

          <div className="footer__newsletter">
            <h4 className="footer__nav-title">Newsletter</h4>
            <p className="footer__newsletter-text">
              Sign up to receive news and updates from Nature4Health.
            </p>
            {subscribed ? (
              <p className="footer__newsletter-success">Thank you for subscribing.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="footer__newsletter-form">
                <input
                  type="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="footer__newsletter-input"
                />
                <button type="submit" className="btn btn-primary footer__newsletter-btn nav-interactive">
                  Sign up
                </button>
              </form>
            )}
            <p className="footer__newsletter-consent">
              I consent to my personal information being processed in accordance with Nature4Health&apos;s privacy policy.
            </p>
          </div>
        </div>

        <div className="footer__contact-row">
          <p className="footer__contact-info">
            <a href="mailto:info@nature4health.net" className="nav-interactive">info@nature4health.net</a>
          </p>
          <p className="footer__contact-info">Nairobi, Kenya</p>
        </div>

        <div className="footer__bottom">
          <div className="footer__copyright">
            <p>© 2022-2026 Nature for Health (N4H)</p>
            <p className="footer__disclaimer">
              If you&apos;re looking for the Scottish charity that promotes physical and mental health by connecting with nature, please visit{' '}
              <a href="https://www.n4h.co.uk/" target="_blank" rel="noopener noreferrer" className="nav-interactive">www.n4h.co.uk</a>
            </p>
          </div>

          <div className="footer__social">
            <a
              href="https://www.linkedin.com/company/nature4health/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer__social-link nav-interactive"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
