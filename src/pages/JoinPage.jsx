import { useState } from 'react';
import { Picture } from '../components/parts';
import { MENTION } from '../data/copy';
import { COUNTRIES } from '../data/countries';

export default function JoinPage() {
  const defaultCountry = COUNTRIES.find((c) => c.code === 'BG') || COUNTRIES[0];

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState(defaultCountry.code);
  const [phone, setPhone] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const selectedCountry =
    COUNTRIES.find((c) => c.code === countryCode) || defaultCountry;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!firstName.trim() || !lastName.trim()) {
      setStatus('error');
      setErrorMsg('Please enter both your First Name and Last Name.');
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Email addresses should follow the format user@domain.com.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          country: selectedCountry.name,
          phone: phone.trim() ? `${selectedCountry.phoneCode} ${phone.trim()}` : '',
          jobTitle: jobTitle.trim(),
          website: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.ok === false) {
        throw new Error(data.error || 'Unable to submit form. Please try again later.');
      }

      setStatus('success');
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setJobTitle('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Unable to submit form. Please try again later.');
    }
  };

  return (
    <main>
      <section className="join-section">
        <div className="join-inner">
          <div className="join-info">
            <h1>Contact us.</h1>
            <p className="join-intro">
              Tell us who you are and how to reach you. If you prefer to write, our email address is
              below.
            </p>
            <p>
              <a href="mailto:sales@palm-consult.com">sales@palm-consult.com</a>
            </p>
            <p>156 Vitosha Blvd, 3rd Floor, 1408</p>
            <p>Sofia, Bulgaria</p>
            <div className="mention">
              <h3>Good things to mention</h3>
              <ul>
                {MENTION.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <Picture name="envelope" />
            </div>
          </div>

          <div className="join-form">
            {status === 'success' ? (
              <div className="form-feedback" role="status">
                Thank you!
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot anti-spam */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="form-honeypot"
                  aria-hidden="true"
                />

                {/* Name */}
                <fieldset className="form-group" style={{ border: 0, padding: 0, margin: '0 0 22px' }}>
                  <legend className="form-legend">Name</legend>
                  <div className="form-row-2">
                    <div>
                      <label htmlFor="firstName" className="form-sublabel">
                        First Name <span className="form-required">(required)</span>
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        className="form-input"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="form-sublabel">
                        Last Name <span className="form-required">(required)</span>
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        className="form-input"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email" className="form-legend">
                    Email <span className="form-required">(required)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Phone */}
                <fieldset className="form-group" style={{ border: 0, padding: 0, margin: '0 0 22px' }}>
                  <legend className="form-legend">Phone</legend>
                  <div className="form-row-phone">
                    <div>
                      <label htmlFor="country" className="form-sublabel">
                        Country
                      </label>
                      <select
                        id="country"
                        name="country"
                        className="form-select"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="phone" className="form-sublabel">
                        Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className="form-input"
                        placeholder={selectedCountry.phoneCode}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Job Title */}
                <div className="form-group">
                  <label htmlFor="jobTitle" className="form-legend">
                    Job Title
                  </label>
                  <input
                    id="jobTitle"
                    name="jobTitle"
                    type="text"
                    autoComplete="organization-title"
                    className="form-input"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="form-submit-btn"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send'}
                </button>

                {status === 'error' && errorMsg && (
                  <p className="form-feedback form-feedback--error" role="alert">
                    {errorMsg}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
