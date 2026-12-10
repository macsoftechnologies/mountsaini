import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, ShieldCheck, RefreshCw } from 'lucide-react';
import { Button } from '../common/Button';
import { siteConfig } from '../../data/siteConfig';

interface FormData {
  name: string;
  email: string;
  phone: string;
  type: 'general' | 'prayer' | 'counseling' | 'volunteer';
  subject: string;
  message: string;
  captchaAnswer: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  captchaAnswer?: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    type: 'prayer',
    subject: '',
    message: '',
    captchaAnswer: ''
  });

  // Client-requested Captcha state
  const [captchaNum1, setCaptchaNum1] = useState(3);
  const [captchaNum2, setCaptchaNum2] = useState(5);

  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 8) + 1;
    setCaptchaNum1(n1);
    setCaptchaNum2(n2);
    setFormData((prev) => ({ ...prev, captchaAnswer: '' }));
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (formData.phone && !/^[\d\s()+-]{7,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please provide a subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message or prayer request.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    // Captcha validation
    const expectedAnswer = (captchaNum1 + captchaNum2).toString();
    if (!formData.captchaAnswer.trim()) {
      newErrors.captchaAnswer = 'Please solve the security Captcha to verify you are human.';
    } else if (formData.captchaAnswer.trim() !== expectedAnswer) {
      newErrors.captchaAnswer = `Incorrect answer. Please solve: ${captchaNum1} + ${captchaNum2}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus('loading');

    // Simulate clean asynchronous API submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        type: 'prayer',
        subject: '',
        message: '',
        captchaAnswer: ''
      });
      generateCaptcha();
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-church-cream-warm shadow-elevated">
      <div className="mb-6 space-y-2 border-b border-church-cream-warm pb-4">
        <h3 className="text-2xl font-serif font-bold text-church-navy">
          Send a Message or Confidential Prayer Request
        </h3>
        <p className="text-xs sm:text-sm text-church-text-muted">
          Our pastoral ministry and intercessory prayer team hold every request in confidence and prayer.
        </p>
        <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-church-text-muted">
          <span><strong>Official Email:</strong> {siteConfig.contact.email}</span>
          <span>•</span>
          <span><strong>Sanctuary:</strong> {siteConfig.contact.address}</span>
        </div>
      </div>

      {status === 'success' ? (
        <div className="py-12 px-6 rounded-2xl bg-church-cream-soft border border-church-gold-200 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-serif font-bold text-church-navy">
            Thank You in the Lord!
          </h4>
          <p className="text-sm text-church-text-muted max-w-md mx-auto leading-relaxed">
            Your message has been verified and safely received. Our prayer leaders and pastoral team will lift your needs before God and respond to your email promptly.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setStatus('idle')}
            className="mt-2"
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {status === 'error' && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>We encountered an issue submitting your request. Please try again or email us directly at {siteConfig.contact.email}.</span>
            </div>
          )}

          {/* Category */}
          <div>
            <label htmlFor="type" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
              Category of Request
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-church-cream-warm bg-church-cream/30 text-church-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-church-gold transition-all"
            >
              <option value="prayer">Intercessory Prayer Request (Confidential)</option>
              <option value="counseling">Christian Counseling & Guidance</option>
              <option value="general">General Church Inquiry</option>
              <option value="volunteer">Volunteer & Ministry Mentorship</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="e.g. Brother John Doe"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.name ? 'border-rose-400 bg-rose-50/20' : 'border-church-cream-warm bg-church-cream/30'
                } text-church-navy text-sm placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold transition-all`}
              />
              {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.email ? 'border-rose-400 bg-rose-50/20' : 'border-church-cream-warm bg-church-cream/30'
                } text-church-navy text-sm placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold transition-all`}
              />
              {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
                Phone Number <span className="text-xs text-church-text-light font-normal">(Optional)</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.phone ? 'border-rose-400 bg-rose-50/20' : 'border-church-cream-warm bg-church-cream/30'
                } text-church-navy text-sm placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold transition-all`}
              />
              {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
                Subject <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="e.g. Prayer for family / Service inquiry"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.subject ? 'border-rose-400 bg-rose-50/20' : 'border-church-cream-warm bg-church-cream/30'
                } text-church-navy text-sm placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold transition-all`}
              />
              {errors.subject && <p className="text-xs text-rose-600 mt-1">{errors.subject}</p>}
            </div>
          </div>

          {/* Message / Prayer Request */}
          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
              Your Message or Prayer Petitions <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="How can our church family pray for you or assist you today?"
              value={formData.message}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.message ? 'border-rose-400 bg-rose-50/20' : 'border-church-cream-warm bg-church-cream/30'
              } text-church-navy text-sm placeholder:text-church-text-light focus:outline-none focus:ring-2 focus:ring-church-gold transition-all resize-none`}
            />
            {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
          </div>

          {/* Client-specified Captcha Verification Block */}
          <div className="p-4 rounded-2xl bg-church-cream-soft border border-church-gold-300/60 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-church-gold" />
                <label htmlFor="captchaAnswer" className="text-xs font-bold text-church-navy uppercase tracking-wider">
                  Spam Security Captcha <span className="text-rose-500">*</span>
                </label>
              </div>
              <button
                type="button"
                onClick={generateCaptcha}
                className="inline-flex items-center space-x-1 text-xs text-church-gold-700 hover:text-church-gold transition-colors font-medium"
                title="Generate new equation"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>New Question</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="px-4 py-2.5 rounded-xl bg-church-navy text-white font-mono font-bold text-sm tracking-wider select-none shadow-sm">
                {captchaNum1} + {captchaNum2} = ?
              </div>
              <div className="flex-grow">
                <input
                  type="text"
                  id="captchaAnswer"
                  name="captchaAnswer"
                  placeholder="Enter the sum"
                  value={formData.captchaAnswer}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border ${
                    errors.captchaAnswer ? 'border-rose-400 bg-rose-50/20' : 'border-church-cream-warm bg-white'
                  } text-church-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-church-gold`}
                />
              </div>
            </div>
            {errors.captchaAnswer && (
              <p className="text-xs text-rose-600">{errors.captchaAnswer}</p>
            )}
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={status === 'loading'}
              className="w-full justify-center shadow-gold font-semibold"
              icon={status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            >
              {status === 'loading' ? 'Verifying & Sending...' : 'Submit Message / Prayer Request'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
