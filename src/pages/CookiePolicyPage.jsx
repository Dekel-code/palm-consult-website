export default function CookiePolicyPage() {
  return (
    <main className="bg-cream legal-page">
      <div className="legal-inner">
        <h3 className="legal-title">Cookie Policy</h3>

        <div style={{ marginBottom: 42 }}>
          <h4 style={{ fontWeight: 700, marginBottom: 14 }}>What are cookies?</h4>
          <p>Cookies are small text files that are placed on your device when you visit a website.</p>
          <p>
            They are widely used to make websites work more efficiently and provide information to
            the website owners.
          </p>
          <p>
            Palm consult LTD uses cookies to improve your experience on our website, analyze site
            traffic, and understand where our visitors are coming from.
          </p>
          <p>
            This Cookie Policy explains what cookies are, how we use them, and your choices
            regarding cookies.
          </p>
        </div>

        <h3 className="legal-subtitle-center">Type of Cookies we use</h3>

        <div className="legal-boxes">
          <div className="legal-box">
            <h4>Essential Cookies</h4>
            <p>
              These cookies are necessary for the website to function properly. They enable basic
              functions like page navigation and access to secure areas of the website.
            </p>
            <p>
              <strong>Examples:</strong>
            </p>
            <ul>
              <li>Session management</li>
              <li>Security features</li>
              <li>Load balancing</li>
            </ul>
            <p>
              <strong>Retention Period:</strong> Session or up to 24 hours
            </p>
          </div>

          <div className="legal-box">
            <h4>Analytics Cookies</h4>
            <p>
              These cookies help us understand how visitors interact with our website by collecting
              and reporting information anonymously.
            </p>
            <p>
              <strong>Examples:</strong>
            </p>
            <ul>
              <li>Page views and traffic sources</li>
              <li>User behavior patterns</li>
              <li>Website performance metrics</li>
            </ul>
            <p>
              <strong>Retention Period:</strong> Session or up to 2 years
            </p>
          </div>

          <div className="legal-box">
            <h4>Functional Cookies</h4>
            <p>
              These cookies enable enhanced functionality and personalization, such as remembering
              your preferences and settings.
            </p>
            <p>
              <strong>Examples:</strong>
            </p>
            <ul>
              <li>Language preferences</li>
              <li>Display settings</li>
              <li>Previous interactions</li>
            </ul>
            <p>
              <strong>Retention Period:</strong> Session or up to 1 year
            </p>
          </div>

          <div className="legal-box">
            <h4>How We Use Cookies</h4>
            <ul>
              <li>To ensure our website functions properly and securely</li>
              <li>To remember your preferences and settings</li>
              <li>To analyze website traffic and user behavior</li>
              <li>To improve our services and user experience</li>
              <li>To understand the effectiveness of our marketing efforts</li>
            </ul>
          </div>

          <div className="legal-box">
            <h4>Your Cookie Choices</h4>
            <p>
              You have the right to accept or reject cookies. Most web browsers automatically
              accept cookies, but you can usually modify your browser settings to decline cookies
              if you prefer.
            </p>
            <p>
              <strong>Browser Settings:</strong>
            </p>
            <p>Chrome: Settings &rarr; Privacy and security &rarr; Cookies and other site data</p>
            <p>Firefox: Settings &rarr; Privacy &amp; Security &rarr; Cookies and Site Data</p>
            <p>Safari: Preferences &rarr; Privacy &rarr; Cookies and website data</p>
            <p>Edge: Settings &rarr; Cookies and site permissions &rarr; Manage and delete cookies</p>
            <p>
              *Please note that blocking or deleting cookies may affect your experience on our
              website and some features may not function properly.
            </p>
          </div>

          <div className="legal-box">
            <h4>Third-Party Cookies</h4>
            <p>
              In addition to our own cookies, we may use third-party cookies from trusted partners
              to help us analyze website usage and improve our services. These third parties may
              also use cookies to deliver targeted advertisements.
            </p>
            <p>
              We do not control the use of these third-party cookies and cannot access them.
              Third-party cookies are governed by the respective privacy policies of those third
              parties.
            </p>
          </div>

          <div className="legal-box">
            <h4>Updates to This Policy</h4>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in our
              practices or for operational, legal, or regulatory reasons. Please revisit this page
              periodically to stay informed about our use of cookies.
            </p>
            <p className="legal-updated">Last Updated: 12-01-2026</p>
          </div>
        </div>

        <div className="legal-contact">
          <h4>Contact US</h4>
          <p>If you have any questions or concerns about this Cookie Policy, please contact us:</p>
          <p>Palm consult LTD</p>
          <p>156 Vitosha Blvd, 3rd Floor, 1408</p>
          <p>Sofia, Bulgaria</p>
          <p>
            Email: <a href="mailto:sales@palm-consult.com">sales@palm-consult.com</a>
          </p>
        </div>
      </div>
    </main>
  );
}
