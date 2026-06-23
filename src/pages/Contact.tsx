import React, { useState } from 'react';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', organization: '', subject: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSending(true);
      setTimeout(() => {
        setSending(false);
        setSubmitted(true);
        setFormData({ name: '', email: '', organization: '', subject: '', message: '' });
      }, 800);
    }
  };

  return (
    <div className="contact-page animate-fade-in">
      <SectionHero
        hero={pageAssets.contact.hero}
        title="Contact us"
      />

      <ContentSection bg="white">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
          <div>
            <p className="body-text" style={{ marginBottom: '2rem' }}>
              Contact us to learn more about Nature for Health and how to get involved in our global initiative.
            </p>
            <h3>N4H Secretariat</h3>
            <p className="body-text">
              Julian Blanc<br />
              United Nations Environment Programme<br />
              United Nations Avenue, P.O. Box 30552<br />
              Nairobi, Kenya
            </p>
            <h3 style={{ marginTop: '1.5rem' }}>Email</h3>
            <p className="body-text">
              <a href="mailto:info@nature4health.net" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                info@nature4health.net
              </a>
            </p>
            <h3 style={{ marginTop: '1.5rem' }}>LinkedIn</h3>
            <p className="body-text">
              <a
                href="https://www.linkedin.com/company/nature4health/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', fontWeight: 600 }}
              >
                linkedin.com/company/nature4health
              </a>
            </p>
          </div>

          <div>
            <h2>Send a Message</h2>
            <p className="body-text" style={{ marginBottom: '2rem' }}>
              We'll get back to you as soon as possible.
            </p>

            {submitted ? (
              <div style={{ padding: '2rem', backgroundColor: 'var(--color-primary-light)', textAlign: 'center' }}>
                <h3 style={{ color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>Message Sent!</h3>
                <p style={{ color: 'var(--color-primary)', margin: 0 }}>
                  We've received your message and will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name *</label>
                    <input type="text" id="name" className="form-control" value={formData.name} onChange={handleChange} required placeholder="Your name" autoComplete="name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input type="email" id="email" className="form-control" value={formData.email} onChange={handleChange} required placeholder="you@example.com" autoComplete="email" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="organization">Organization</label>
                  <input type="text" id="organization" className="form-control" value={formData.organization} onChange={handleChange} placeholder="Your organization (optional)" autoComplete="organization" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <select id="subject" className="form-control" value={formData.subject} onChange={handleChange} style={{ cursor: 'pointer', appearance: 'auto' }}>
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="media">Media &amp; Press</option>
                    <option value="eoi">Expression of Interest</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message *</label>
                  <textarea id="message" rows={5} className="form-control" value={formData.message} onChange={handleChange} required placeholder="How can we help you?" />
                </div>
                <button type="submit" className="btn btn-primary" id="contact-form-submit" style={{ width: '100%', marginTop: '0.5rem' }} disabled={sending}>
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </ContentSection>
    </div>
  );
};
export default Contact;
