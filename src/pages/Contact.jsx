import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import {
  CUSTOMISATION_OPTIONS,
  PLACEHOLDER_CONTACT,
  PRODUCT_REQUIREMENT_OPTIONS,
  SPORT_OPTIONS,
} from '../data/navigation';
import '../styles/contact.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  teamName: '',
  sport: '',
  playerCount: '',
  products: [],
  customisations: [],
  message: '',
};

function validateField(name, value, formState) {
  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Enter your full name.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!value.trim()) return 'Enter an email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
        return 'Enter a valid email address (for example, captain@club.com).';
      }
      return '';
    case 'phone': {
      const digits = value.replace(/\D/g, '');
      if (!value.trim()) return 'Enter a contact phone number.';
      if (digits.length < 10 || digits.length > 15) {
        return 'Enter a valid 10 to 15 digit phone number.';
      }
      return '';
    }
    case 'teamName':
      if (!value.trim()) return 'Enter your team, club, or organisation name.';
      return '';
    case 'sport':
      if (!value) return 'Select a primary sport.';
      return '';
    case 'playerCount': {
      const count = Number(value);
      if (!value) return 'Enter the estimated number of players.';
      if (!Number.isInteger(count) || count < 1) {
        return 'Number of players must be at least 1.';
      }
      return '';
    }
    case 'products':
      if (formState.products.length === 0) {
        return 'Select at least one product category required for your team.';
      }
      return '';
    default:
      return '';
  }
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('product');

  const [formData, setFormData] = useState(() => ({
    ...INITIAL_FORM,
    message: preselectedProduct
      ? `Interested in custom team pricing for: ${preselectedProduct}.`
      : '',
  }));

  const [touched, setTouched] = useState({});
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Interested in custom team pricing for: ${preselectedProduct}.`,
      }));
    }
  }, [preselectedProduct]);

  const errors = {
    fullName: validateField('fullName', formData.fullName, formData),
    email: validateField('email', formData.email, formData),
    phone: validateField('phone', formData.phone, formData),
    teamName: validateField('teamName', formData.teamName, formData),
    sport: validateField('sport', formData.sport, formData),
    playerCount: validateField('playerCount', formData.playerCount, formData),
    products: validateField('products', formData.products, formData),
  };

  const shouldShowError = (field) =>
    Boolean((touched[field] || hasSubmittedAttempt) && errors[field]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const toggleMultiOption = (field, option) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFormData((prev) => {
      const exists = prev[field].includes(option);
      const next = exists
        ? prev[field].filter((item) => item !== option)
        : [...prev[field], option];
      return { ...prev, [field]: next };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasSubmittedAttempt(true);

    const firstInvalidKey = Object.keys(errors).find((key) => Boolean(errors[key]));
    if (firstInvalidKey) {
      const errorCount = Object.values(errors).filter(Boolean).length;
      setLiveAnnouncement(
        `Please fix ${errorCount} ${
          errorCount === 1 ? 'field' : 'fields'
        } highlighted in the custom order form.`
      );

      // Focus the first invalid form control for keyboard and screen reader users.
      const targetEl = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`);
      if (targetEl && typeof targetEl.focus === 'function') {
        targetEl.focus();
      }
      return;
    }

    /*
      BACKEND / EMAIL INTEGRATION NOTE:
      This frontend assignment uses client-side validation and displays a preview
      confirmation without sending data to a live server.
      To connect a real backend later:
      1. Formspree / Web3Forms: POST `formData` as JSON via `fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', ... })`
      2. EmailJS: call `emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)`
      3. Custom Express / Serverless API: POST to `/api/custom-order` with loading + error state handling.
    */
    setLiveAnnouncement('Custom teamwear enquiry validated and previewed.');
    setSubmittedBrief({ ...formData });
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setTouched({});
    setHasSubmittedAttempt(false);
    setSubmittedBrief(null);
    setLiveAnnouncement('');
  };

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <SectionHeading
            dark
            as="h1"
            eyebrow="Custom Teamwear Enquiry"
            title="START YOUR TEAM ORDER."
            subtitle="Share your squad details, kit items, and personalisation needs to generate a structured project brief."
          />
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <aside className="contact-aside">
            <div className="contact-aside__card">
              <h2 className="contact-aside__title">What Happens Next</h2>
              <ul className="contact-aside__list">
                <li>01. We review your sport, roster size, and kit selections.</li>
                <li>02. You receive digital colourway &amp; logo placement mockups.</li>
                <li>03. Once sizing and artwork are signed off, production begins.</li>
              </ul>
            </div>

            <div className="contact-aside__card">
              <h2 className="contact-aside__title">Studio Details (Placeholder)</h2>
              <ul className="contact-aside__list">
                <li>Email: {PLACEHOLDER_CONTACT.email}</li>
                <li>Phone: {PLACEHOLDER_CONTACT.phone}</li>
                <li>Studio: {PLACEHOLDER_CONTACT.address}</li>
                <li>Hours: {PLACEHOLDER_CONTACT.hours}</li>
              </ul>
            </div>

            <div className="contact-aside__note">
              <strong>Frontend Demonstration Notice</strong>
              No live email or payment backend is attached to this demo. Submitting
              validates every field on the client and previews your structured order
              brief.
            </div>
          </aside>

          <div>
            <div className="visually-hidden" aria-live="polite">
              {liveAnnouncement}
            </div>

            {submittedBrief ? (
              <div className="order-confirmation" role="region" aria-label="Order brief summary">
                <span className="order-confirmation__badge">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Enquiry Brief Ready (Demo Preview)</span>
                </span>

                <h2 className="order-confirmation__title">
                  THANK YOU, {submittedBrief.fullName}.
                </h2>
                <p>
                  Your custom teamwear brief for{' '}
                  <strong>{submittedBrief.teamName}</strong> has been validated and
                  formatted below.
                </p>

                <div className="order-confirmation__summary">
                  <div>
                    <span className="order-confirmation__label">Contact</span>
                    <span className="order-confirmation__value">
                      {submittedBrief.email} &bull; {submittedBrief.phone}
                    </span>
                  </div>
                  <div>
                    <span className="order-confirmation__label">Sport &amp; Squad</span>
                    <span className="order-confirmation__value">
                      {submittedBrief.sport} ({submittedBrief.playerCount} Players)
                    </span>
                  </div>
                  <div>
                    <span className="order-confirmation__label">Product Requirements</span>
                    <span className="order-confirmation__value">
                      {submittedBrief.products.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="order-confirmation__label">Customisation</span>
                    <span className="order-confirmation__value">
                      {submittedBrief.customisations.length > 0
                        ? submittedBrief.customisations.join(', ')
                        : 'Standard club setup'}
                    </span>
                  </div>
                  {submittedBrief.message && (
                    <div>
                      <span className="order-confirmation__label">Notes</span>
                      <span className="order-confirmation__value">
                        {submittedBrief.message}
                      </span>
                    </div>
                  )}
                </div>

                <div className="order-confirmation__notice">
                  <strong>Note:</strong> Because this is a static frontend project, this
                  enquiry has <em>not</em> been transmitted to a live company inbox. See
                  the documented integration guide in <code>src/pages/Contact.jsx</code>{' '}
                  and <code>README.md</code> to connect Formspree, EmailJS, or a custom
                  API endpoint.
                </div>

                <div className="hero__actions">
                  <button
                    type="button"
                    className="btn btn--ink"
                    onClick={handleReset}
                  >
                    Submit Another Brief
                  </button>
                  <Link to="/shop" className="btn btn--outline-dark">
                    Back to Catalogue
                  </Link>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                className="order-form"
                noValidate
                onSubmit={handleSubmit}
              >
                <div className="order-form__row">
                  <div className="form-field">
                    <label htmlFor="fullName" className="form-field__label">
                      Full Name <span className="form-field__required">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      className={`form-control ${
                        shouldShowError('fullName') ? 'user-invalid-fallback' : ''
                      }`}
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={shouldShowError('fullName') ? 'true' : 'false'}
                      aria-describedby={
                        shouldShowError('fullName') ? 'fullName-error' : undefined
                      }
                    />
                    {shouldShowError('fullName') && (
                      <div id="fullName-error" className="form-field__error">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </div>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="form-field__label">
                      Email Address <span className="form-field__required">*</span>
                    </label>
                    <span id="email-hint" className="form-field__hint">
                      Format: captain@club.com
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={`form-control ${
                        shouldShowError('email') ? 'user-invalid-fallback' : ''
                      }`}
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={shouldShowError('email') ? 'true' : 'false'}
                      aria-describedby={
                        shouldShowError('email') ? 'email-hint email-error' : 'email-hint'
                      }
                    />
                    {shouldShowError('email') && (
                      <div id="email-error" className="form-field__error">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-form__row">
                  <div className="form-field">
                    <label htmlFor="phone" className="form-field__label">
                      Phone Number <span className="form-field__required">*</span>
                    </label>
                    <span id="phone-hint" className="form-field__hint">
                      10–15 digits with optional country code
                    </span>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      className={`form-control ${
                        shouldShowError('phone') ? 'user-invalid-fallback' : ''
                      }`}
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={shouldShowError('phone') ? 'true' : 'false'}
                      aria-describedby={
                        shouldShowError('phone') ? 'phone-hint phone-error' : 'phone-hint'
                      }
                    />
                    {shouldShowError('phone') && (
                      <div id="phone-error" className="form-field__error">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </div>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="teamName" className="form-field__label">
                      Team / Organisation Name{' '}
                      <span className="form-field__required">*</span>
                    </label>
                    <input
                      id="teamName"
                      name="teamName"
                      type="text"
                      required
                      autoComplete="organization"
                      className={`form-control ${
                        shouldShowError('teamName') ? 'user-invalid-fallback' : ''
                      }`}
                      value={formData.teamName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={shouldShowError('teamName') ? 'true' : 'false'}
                      aria-describedby={
                        shouldShowError('teamName') ? 'teamName-error' : undefined
                      }
                    />
                    {shouldShowError('teamName') && (
                      <div id="teamName-error" className="form-field__error">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.teamName}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-form__row">
                  <div className="form-field">
                    <label htmlFor="sport" className="form-field__label">
                      Sport Selection <span className="form-field__required">*</span>
                    </label>
                    <select
                      id="sport"
                      name="sport"
                      required
                      className={`form-control ${
                        shouldShowError('sport') ? 'user-invalid-fallback' : ''
                      }`}
                      value={formData.sport}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={shouldShowError('sport') ? 'true' : 'false'}
                      aria-describedby={
                        shouldShowError('sport') ? 'sport-error' : undefined
                      }
                    >
                      <option value="">Select primary sport</option>
                      {SPORT_OPTIONS.map((sport) => (
                        <option key={sport} value={sport}>
                          {sport}
                        </option>
                      ))}
                    </select>
                    {shouldShowError('sport') && (
                      <div id="sport-error" className="form-field__error">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.sport}</span>
                      </div>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="playerCount" className="form-field__label">
                      Number of Players <span className="form-field__required">*</span>
                    </label>
                    <input
                      id="playerCount"
                      name="playerCount"
                      type="number"
                      min="1"
                      step="1"
                      required
                      placeholder="e.g. 18"
                      className={`form-control ${
                        shouldShowError('playerCount') ? 'user-invalid-fallback' : ''
                      }`}
                      value={formData.playerCount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={shouldShowError('playerCount') ? 'true' : 'false'}
                      aria-describedby={
                        shouldShowError('playerCount') ? 'playerCount-error' : undefined
                      }
                    />
                    {shouldShowError('playerCount') && (
                      <div id="playerCount-error" className="form-field__error">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>{errors.playerCount}</span>
                      </div>
                    )}
                  </div>
                </div>

                <fieldset
                  className="form-fieldset"
                  aria-describedby={
                    shouldShowError('products') ? 'products-error' : undefined
                  }
                >
                  <legend className="form-fieldset__legend">
                    Product Requirements <span className="form-field__required">*</span>
                  </legend>
                  <div className="checkbox-grid">
                    {PRODUCT_REQUIREMENT_OPTIONS.map((option, idx) => (
                      <label key={option} className="checkbox-pill">
                        <input
                          type="checkbox"
                          name={idx === 0 ? 'products' : undefined}
                          checked={formData.products.includes(option)}
                          onChange={() => toggleMultiOption('products', option)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {shouldShowError('products') && (
                    <div id="products-error" className="form-field__error">
                      <AlertCircle size={15} aria-hidden="true" />
                      <span>{errors.products}</span>
                    </div>
                  )}
                </fieldset>

                <fieldset className="form-fieldset">
                  <legend className="form-fieldset__legend">
                    Customisation Requirements
                  </legend>
                  <div className="checkbox-grid">
                    {CUSTOMISATION_OPTIONS.map((option) => (
                      <label key={option} className="checkbox-pill">
                        <input
                          type="checkbox"
                          checked={formData.customisations.includes(option)}
                          onChange={() => toggleMultiOption('customisations', option)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="form-field">
                  <label htmlFor="message" className="form-field__label">
                    Additional Message
                  </label>
                  <span id="message-hint" className="form-field__hint">
                    Share colour preferences, tournament deadline, or crest details.
                  </span>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control"
                    aria-describedby="message-hint"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="order-form__submit-row">
                  <p className="order-form__disclaimer">
                    Fields marked with <span className="form-field__required">*</span> are
                    required to preview your custom order brief.
                  </p>
                  <button type="submit" className="btn btn--accent">
                    <span>Preview Team Brief</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
