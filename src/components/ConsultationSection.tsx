import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { validateConsultationForm, ValidationErrors } from '../utils/estimator';

interface ConsultationSectionProps {
  attachedSummary: string;
}

interface SubmittedBooking {
  referenceId: string;
  fullName: string;
  phone: string;
  city: string;
  attachedSummary: string;
}

export function ConsultationSection({ attachedSummary }: ConsultationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);

  useEffect(() => {
    if (attachedSummary && !notes.includes(attachedSummary)) {
      setNotes((prev) => (prev.trim() ? `${attachedSummary}\n${prev}` : attachedSummary));
    }
  }, [attachedSummary]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateConsultationForm({ fullName, phone, email, city, notes });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }
    const refNumber = `IK-${new Date().getFullYear().toString().slice(-2)}${Math.floor(1000 + (fullName.length * 137 + phone.length * 53) % 8999)}`;
    setSubmitted({
      referenceId: refNumber,
      fullName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      attachedSummary: notes.trim(),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left Studio Principal Card */}
      <div className="lg:col-span-5 rounded-2xl bg-[#171411] text-[#FAF7F2] p-7 sm:p-9 flex flex-col justify-between">
        <div>
          <p className="text-xs font-mono tracking-wider text-[#E6BA66]">PRIVATE STUDIO CONSULTATION</p>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-balance">
            Speak Directly With {STUDIO_CONTACT.principal}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#C8BCA9]">
            Schedule a private architectural discovery session to review floorplans, 3D spatial feasibility, turnkey timelines, and curated stone & timber sample boxes.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#2D251C] pt-6">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#E6BA66] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#A89C8B]">Direct Principal Lines</div>
                <div className="mt-1 flex flex-col gap-1 font-mono text-sm tabular-nums">
                  <a href={`tel:+91${STUDIO_CONTACT.phones[0]}`} className="hover:text-[#E6BA66] transition-colors">
                    {STUDIO_CONTACT.formattedPhones[0]}
                  </a>
                  <a href={`tel:+91${STUDIO_CONTACT.phones[1]}`} className="hover:text-[#E6BA66] transition-colors">
                    {STUDIO_CONTACT.formattedPhones[1]}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#E6BA66] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#A89C8B]">Studio Desk</div>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="mt-1 inline-block text-sm hover:text-[#E6BA66] transition-colors"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#E6BA66] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#A89C8B]">Active Practice Regions</div>
                <div className="mt-1 text-sm text-[#EAE2D6]">
                  {STUDIO_CONTACT.studios.join(' · ')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#2D251C] text-xs text-[#A89C8B]">
          {STUDIO_CONTACT.brandName} · {STUDIO_CONTACT.tagline}
        </div>
      </div>

      {/* Right Validated Consultation Form */}
      <div className="lg:col-span-7 rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] p-7 sm:p-9">
        {submitted ? (
          <div className="h-full flex flex-col justify-center py-6" data-testid="consultation-confirmation">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#171411]">
              <CheckCircle2 className="w-5 h-5 text-[#9B6B1D]" />
              <span>Consultation Request Confirmed</span>
            </div>
            <h4 className="mt-3 font-display text-3xl font-semibold text-[#171411]">
              Thank you, {submitted.fullName}.
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4C4339]">
              Your spatial brief for <span className="font-semibold text-[#171411]">{submitted.city}</span> has been logged with {STUDIO_CONTACT.principal}’s studio desk. Reference ID:{' '}
              <span className="font-mono font-medium text-[#171411]">{submitted.referenceId}</span>.
            </p>
            {submitted.attachedSummary && (
              <div className="mt-4 rounded-xl bg-[#FAF7F2] border border-[#DDD4C4] p-4 text-xs text-[#3A332B] whitespace-pre-line">
                {submitted.attachedSummary}
              </div>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="rounded-lg bg-[#171411] px-4 py-2.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#2F2821] transition-colors cursor-pointer"
              >
                Submit Another Brief
              </button>
              <a
                href={`tel:+91${STUDIO_CONTACT.phones[0]}`}
                className="text-xs font-semibold text-[#8E5F15] hover:underline"
              >
                Call Studio Now ({STUDIO_CONTACT.formattedPhones[0]})
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {attachedSummary && (
              <div className="rounded-xl bg-[#FAF7F2] border border-[#C8923A] px-4 py-3 text-xs text-[#171411]">
                <span className="font-semibold text-[#8E5F15]">Attached Estimator Brief: </span>
                <span>{attachedSummary}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="consult-name" className="block text-xs font-semibold text-[#3A332B] mb-1.5">
                  Full Name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aarav Singhania"
                  className="w-full rounded-lg border border-[#D4C9B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#171411] focus:outline-none focus:border-[#B5812D]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#9F2D20]" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="consult-phone" className="block text-xs font-semibold text-[#3A332B] mb-1.5">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-lg border border-[#D4C9B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#171411] focus:outline-none focus:border-[#B5812D]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#9F2D20]" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="consult-email" className="block text-xs font-semibold text-[#3A332B] mb-1.5">
                  Email Address
                </label>
                <input
                  id="consult-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-[#D4C9B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#171411] focus:outline-none focus:border-[#B5812D]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#9F2D20]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="consult-city" className="block text-xs font-semibold text-[#3A332B] mb-1.5">
                  Project City & Locality
                </label>
                <input
                  id="consult-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Indore · Vijay Nagar"
                  className="w-full rounded-lg border border-[#D4C9B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#171411] focus:outline-none focus:border-[#B5812D]"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#9F2D20]" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#3A332B] mb-1.5">
                Spatial Brief & Timeline Notes
              </label>
              <textarea
                id="consult-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your property stage (bare shell / renovation / turnkey villa), target move-in window, or preferred design language..."
                className="w-full rounded-lg border border-[#D4C9B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#171411] focus:outline-none focus:border-[#B5812D]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#6B6155]">
                Direct studio response within 24 hours.
              </p>
              <button
                type="submit"
                className="rounded-lg bg-[#171411] px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#2F2821] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule Private Discovery Call
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
