import { useId, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  LandPlot,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROJECT_TYPES, SITE, ZONES } from '../../constants/policy';
import { NAV_STATE_ITEMS } from '../../constants/nav-states';
import {
  INITIAL_INTAKE,
  ROAD_WIDTH_OPTIONS,
  buildWhatsAppLink,
  getCitiesForState,
  submitIntakeToSheet,
  validateIntakeStep,
} from '../../utils/intake';

const STEPS = [
  {
    id: 1,
    title: 'Contact details',
    desc: 'Who we should reach regarding this project',
    icon: User,
  },
  {
    id: 2,
    title: 'Land & site',
    desc: 'Location, parcel size, and facing road width',
    icon: LandPlot,
  },
  {
    id: 3,
    title: 'Project scope',
    desc: 'Rooms, F&B outlets, and investment scale',
    icon: Building2,
  },
];

function Field({ id, label, hint, children, required }) {
  return (
    <div className="intake-field">
      <label className="input-label" htmlFor={id}>
        <span className="input-label__text">{label}</span>
        <span className={`input-required ${required ? 'input-required--on' : ''}`} aria-hidden="true">
          *
        </span>
      </label>
      {children}
      {hint && <p className="intake-hint">{hint}</p>}
    </div>
  );
}

function CurrencyField({ id, label, hint, value, onChange, placeholder, required }) {
  return (
    <Field id={id} label={label} hint={hint} required={required}>
      <div className="intake-input-suffix">
        <span className="intake-input-suffix__prefix">₹</span>
        <input
          id={id}
          className="input-field intake-input-suffix__input"
          type="number"
          min="0"
          step="0.1"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
        <span className="intake-input-suffix__unit">Cr</span>
      </div>
    </Field>
  );
}

function ChoiceGroup({ options, value, onChange, columns = 4 }) {
  return (
    <div
      className="intake-choice-grid"
      style={{ '--intake-cols': columns }}
      role="group"
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`intake-choice ${value === opt.value ? 'intake-choice--active' : ''}`}
          aria-pressed={value === opt.value}
        >
          <span className="intake-choice__label">{opt.label}</span>
          {opt.sub && <span className="intake-choice__sub">{opt.sub}</span>}
        </button>
      ))}
    </div>
  );
}

export default function IntakeForm() {
  const baseId = useId();
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL_INTAKE);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const update = (field, value) => setData((prev) => ({ ...prev, [field]: value }));

  const handleStateChange = (value) => {
    setData((prev) => ({
      ...prev,
      state: value,
      city: '',
      district: '',
      zone: 'C',
      region: '',
    }));
  };

  const handleCityChange = (value) => {
    setData((prev) => ({
      ...prev,
      city: value,
      district: '',
    }));
  };

  const stateCities = data.state ? getCitiesForState(data.state) : [];

  const currentStep = STEPS[step - 1];
  const isHotelScale = ['hotel', 'ultraMega'].includes(data.projectType);
  const canNext = validateIntakeStep(step, data);
  const fieldId = (name) => `${baseId}-${name}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canNext || submitting) return;
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      await submitIntakeToSheet(data);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not save your inquiry. Please try WhatsApp or call us directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="intake-shell">
        <div className="intake-success">
          <div className="intake-success__icon">
            <CheckCircle2 className="h-7 w-7 text-[#c9a96e]" />
          </div>
          <h3 className="intake-success__title">Inquiry received</h3>
          <p className="intake-success__text">
            Your project details have been logged. Our advisory team will review eligibility under
            your state&apos;s tourism policy and respond shortly. You can also reach us directly on
            WhatsApp or phone.
          </p>
          <div className="intake-success__actions">
            <a
              href={buildWhatsAppLink(data)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Send on WhatsApp
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="btn-secondary inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold"
            >
              <Phone className="h-4 w-4" />
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    );
  }

  const StepIcon = currentStep.icon;

  return (
    <div className="intake-shell">
      <div className="intake-layout">
        <aside className="intake-sidebar">
          <div className="intake-sidebar__head">
            <p className="intake-sidebar__eyebrow">State policy advisory</p>
            <h3 className="intake-sidebar__title">Project inquiry</h3>
            <p className="intake-sidebar__desc">
              Structured intake for hotel developers evaluating tourism incentives in Maharashtra,
              Gujarat, Rajasthan, Karnataka, AP, Telangana, or Madhya Pradesh.
            </p>
          </div>

          <ol className="intake-steps" aria-label="Form progress">
            {STEPS.map((s) => {
              const done = step > s.id;
              const active = step === s.id;
              const Icon = s.icon;
              return (
                <li
                  key={s.id}
                  className={`intake-step ${active ? 'intake-step--active' : ''} ${
                    done ? 'intake-step--done' : ''
                  }`}
                >
                  <span className="intake-step__marker" aria-hidden="true">
                    {done ? <Check className="h-3.5 w-3.5" /> : s.id}
                  </span>
                  <span className="intake-step__body">
                    <span className="intake-step__title">{s.title}</span>
                    <span className="intake-step__desc">{s.desc}</span>
                  </span>
                  <Icon className="intake-step__icon" aria-hidden="true" />
                </li>
              );
            })}
          </ol>

          <p className="intake-sidebar__note">
            Information shared here is treated as confidential and used only for eligibility and
            advisory assessment.
          </p>
        </aside>

        <form onSubmit={handleSubmit} className="intake-main">
          <div className="intake-mobile-progress" aria-hidden="true">
            {STEPS.map((s) => (
              <span
                key={s.id}
                className={`intake-mobile-progress__dot ${
                  step >= s.id ? 'intake-mobile-progress__dot--active' : ''
                }`}
              />
            ))}
          </div>

          <header className="intake-main__header">
            <div className="intake-main__icon">
              <StepIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="intake-main__step">
                Step {step} of {STEPS.length}
              </p>
              <h3 className="intake-main__title">{currentStep.title}</h3>
              <p className="intake-main__desc">{currentStep.desc}</p>
            </div>
          </header>

          {step === 1 && (
            <div className="intake-body">
              <div className="intake-section">
                <Field id={fieldId('state')} label="Project state" required>
                  <select
                    id={fieldId('state')}
                    className="input-field"
                    value={data.state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    required
                  >
                    <option value="">Select state</option>
                    {NAV_STATE_ITEMS.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.stateName}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id={fieldId('name')} label="Full name" required>
                  <input
                    id={fieldId('name')}
                    className="input-field"
                    value={data.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    autoComplete="name"
                    required
                  />
                </Field>
                <div className="intake-pair-row">
                  <Field id={fieldId('phone')} label="Mobile number" required>
                    <input
                      id={fieldId('phone')}
                      className="input-field"
                      type="tel"
                      value={data.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="10-digit number"
                      autoComplete="tel"
                      required
                    />
                  </Field>
                  <Field id={fieldId('email')} label="Email address" required>
                    <input
                      id={fieldId('email')}
                      className="input-field"
                      type="email"
                      value={data.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="you@developer.com"
                      autoComplete="email"
                      required
                    />
                  </Field>
                </div>
                <Field id={fieldId('company')} label="Company / developer entity">
                  <input
                    id={fieldId('company')}
                    className="input-field"
                    value={data.company}
                    onChange={(e) => update('company', e.target.value)}
                    placeholder="Optional — SPV, group, or promoter name"
                  />
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="intake-body">
              <div className="intake-section">
                <p className="intake-section__label">Location</p>
                {data.state ? (
                  <Field
                    id={fieldId('city')}
                    label="City"
                    required
                    hint="Select the major city nearest your project site"
                  >
                    <select
                      id={fieldId('city')}
                      className="input-field"
                      value={data.city}
                      onChange={(e) => handleCityChange(e.target.value)}
                      required
                    >
                      <option value="">Select city</option>
                      {stateCities.map((city) => (
                        <option key={city.slug} value={city.slug}>
                          {city.name}
                        </option>
                      ))}
                      <option value="other">Other / not listed</option>
                    </select>
                  </Field>
                ) : (
                  <p className="intake-hint mb-4">
                    Select a project state in step 1 to choose a city.
                  </p>
                )}
                {data.city === 'other' && (
                  <Field
                    id={fieldId('district')}
                    label="City name"
                    required
                    hint="Enter your city if it is not in the list above"
                  >
                    <input
                      id={fieldId('district')}
                      className="input-field"
                      value={data.district}
                      onChange={(e) => update('district', e.target.value)}
                      placeholder="e.g. Vadodara, Aurangabad"
                      required
                    />
                  </Field>
                )}
                <Field
                  id={fieldId('location')}
                  label="Land location"
                  required
                  hint="Village, locality, survey number, or plot address"
                >
                  <input
                    id={fieldId('location')}
                    className="input-field"
                    value={data.location}
                    onChange={(e) => update('location', e.target.value)}
                    placeholder={
                      data.state === 'maharashtra'
                        ? 'e.g. Maval, Lonavala — Pune district'
                        : 'e.g. Kutch, Statue of Unity circuit — Gujarat'
                    }
                    required
                  />
                </Field>
                {data.city && data.city !== 'other' && (
                  <Field
                    id={fieldId('district')}
                    label="District / taluka"
                    hint="Optional — sub-district or locality within the selected city"
                  >
                    <input
                      id={fieldId('district')}
                      className="input-field"
                      value={data.district}
                      onChange={(e) => update('district', e.target.value)}
                      placeholder="e.g. Lonavala, PCMC, Amer"
                    />
                  </Field>
                )}
                {data.state === 'maharashtra' ? (
                  <Field label="Tourism zone" required hint="Zone drives stamp duty, SGST, and FSI benefits">
                    <ChoiceGroup
                      columns={4}
                      value={data.zone}
                      onChange={(v) => update('zone', v)}
                      options={Object.values(ZONES).map((z) => ({
                        value: z.id,
                        label: z.name,
                        sub: z.areas.split(',')[0],
                      }))}
                    />
                  </Field>
                ) : (
                  <Field
                    id={fieldId('region')}
                    label="Region / policy category"
                    hint="e.g. High Priority Destination (Gujarat), Category 2 (Rajasthan), outside Bengaluru (Karnataka)"
                  >
                    <input
                      id={fieldId('region')}
                      className="input-field"
                      value={data.region}
                      onChange={(e) => update('region', e.target.value)}
                      placeholder="Optional — helps us map your incentive tier"
                    />
                  </Field>
                )}
              </div>

              <div className="intake-section">
                <p className="intake-section__label">Parcel & access</p>
                <div className="intake-grid intake-grid--land">
                  <Field id={fieldId('landSize')} label="Land size" required>
                    <input
                      id={fieldId('landSize')}
                      className="input-field"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={data.landSize}
                      onChange={(e) => update('landSize', e.target.value)}
                      placeholder="e.g. 2.5"
                      required
                    />
                  </Field>
                  <Field id={fieldId('landUnit')} label="Unit">
                    <select
                      id={fieldId('landUnit')}
                      className="input-field"
                      value={data.landUnit}
                      onChange={(e) => update('landUnit', e.target.value)}
                    >
                      <option value="acres">Acres</option>
                      <option value="sqm">Sq. metres</option>
                      <option value="hectares">Hectares</option>
                    </select>
                  </Field>
                </div>
                <Field
                  label="Width of facing road"
                  required
                  hint={
                    data.state === 'maharashtra'
                      ? 'Determines additional tourism FSI under MTP 2024'
                      : 'Used for development planning and eligibility review'
                  }
                >
                  <ChoiceGroup
                    columns={4}
                    value={data.roadWidth}
                    onChange={(v) => update('roadWidth', v)}
                    options={ROAD_WIDTH_OPTIONS.map((opt) => ({
                      value: opt.value,
                      label: opt.label,
                      sub: opt.fsiHint,
                    }))}
                  />
                  <div className="intake-input-suffix mt-3">
                    <input
                      id={fieldId('roadWidth')}
                      className="input-field"
                      type="number"
                      min="3"
                      step="0.5"
                      value={data.roadWidth}
                      onChange={(e) => update('roadWidth', e.target.value)}
                      placeholder="Exact width if different"
                      required
                      aria-label="Road width in metres"
                    />
                    <span className="intake-input-suffix__unit">metres</span>
                  </div>
                </Field>
                <CurrencyField
                  id={fieldId('estimatedLandCost')}
                  label="Estimated land cost"
                  hint="Expected land acquisition or lease value — used for stamp duty planning"
                  value={data.estimatedLandCost}
                  onChange={(e) => update('estimatedLandCost', e.target.value)}
                  placeholder="e.g. 12"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="intake-body">
              <div className="intake-section">
                <p className="intake-section__label">Project classification</p>
                <Field id={fieldId('projectType')} label="Project type" required>
                  <select
                    id={fieldId('projectType')}
                    className="input-field"
                    value={data.projectType}
                    onChange={(e) => update('projectType', e.target.value)}
                  >
                    {Object.values(PROJECT_TYPES).map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  id={fieldId('totalRooms')}
                  label="Total rooms"
                  required
                  hint={
                    isHotelScale
                      ? 'Minimum 10 rooms typically required for hotel-scale eligibility in most state policies'
                      : 'Planned room inventory across all categories'
                  }
                >
                  <input
                    id={fieldId('totalRooms')}
                    className="input-field"
                    type="number"
                    min="0"
                    value={data.totalRooms}
                    onChange={(e) => update('totalRooms', e.target.value)}
                    placeholder={isHotelScale ? 'e.g. 80' : 'e.g. 6'}
                    required
                  />
                </Field>
              </div>

              <div className="intake-section">
                <p className="intake-section__label">Investment estimates</p>
                <div className="intake-pair-row">
                  <CurrencyField
                    id={fieldId('estimatedProjectCost')}
                    label="Estimated project cost"
                    hint="Total development cost including land, construction, and pre-operative expenses"
                    value={data.estimatedProjectCost}
                    onChange={(e) => update('estimatedProjectCost', e.target.value)}
                    placeholder="e.g. 65"
                  />
                  <CurrencyField
                    id={fieldId('estimatedFci')}
                    label="Estimated FCI"
                    hint="Fixed capital investment excluding land — used for capital subsidy planning"
                    value={data.estimatedFci}
                    onChange={(e) => update('estimatedFci', e.target.value)}
                    placeholder="e.g. 50"
                  />
                </div>
              </div>

              <div className="intake-section">
                <p className="intake-section__label">F&B & event outlets</p>
                <div className="intake-grid intake-grid--2">
                  <Field id={fieldId('restaurants')} label="Restaurants">
                    <input
                      id={fieldId('restaurants')}
                      className="input-field"
                      type="number"
                      min="0"
                      value={data.restaurants}
                      onChange={(e) => update('restaurants', e.target.value)}
                    />
                  </Field>
                  <Field id={fieldId('banquets')} label="Banquet / conference halls">
                    <input
                      id={fieldId('banquets')}
                      className="input-field"
                      type="number"
                      min="0"
                      value={data.banquets}
                      onChange={(e) => update('banquets', e.target.value)}
                    />
                  </Field>
                  <Field id={fieldId('bars')} label="Bars / lounges">
                    <input
                      id={fieldId('bars')}
                      className="input-field"
                      type="number"
                      min="0"
                      value={data.bars}
                      onChange={(e) => update('bars', e.target.value)}
                    />
                  </Field>
                  <Field id={fieldId('meetingRooms')} label="Meeting rooms">
                    <input
                      id={fieldId('meetingRooms')}
                      className="input-field"
                      type="number"
                      min="0"
                      value={data.meetingRooms}
                      onChange={(e) => update('meetingRooms', e.target.value)}
                    />
                  </Field>
                </div>
              </div>

              <div className="intake-section">
                <Field id={fieldId('notes')} label="Additional project notes">
                  <textarea
                    id={fieldId('notes')}
                    className="input-field intake-textarea"
                    value={data.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    placeholder="Land status, timeline, existing structure, specific subsidy goals, or approval stage…"
                    rows={4}
                  />
                </Field>
              </div>
            </div>
          )}

          <footer className="intake-footer">
            {submitError && (
              <p className="intake-error" role="alert">
                {submitError}
              </p>
            )}
            <div className="intake-footer__actions">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  disabled={submitting}
                  className="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={!canNext || submitting}
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-lg px-8 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-45"
              >
                {submitting ? (
                  'Submitting…'
                ) : step < 3 ? (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Submit inquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
}
