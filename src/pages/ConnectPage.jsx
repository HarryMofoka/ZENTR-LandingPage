import { useRef, useState } from 'react';
import useRevealAnimation from '../hooks/useRevealAnimation';
import Footer from '../components/Footer/Footer';
import { submitContactForm } from '../services/forms';

const TEAM = [
    {
        name: 'Kagiso Mokoena',
        role: 'Creative Director',
        location: 'Johannesburg',
        bio: 'Former lead designer at Ogilvy SA. Passionate about merging African visual traditions with modern digital craft.',
    },
    {
        name: 'Lindiwe Ndaba',
        role: 'Head of Engineering',
        location: 'Cape Town',
        bio: 'Full-stack architect with 12 years in fintech. Built payment systems processing R2B+ annually.',
    },
    {
        name: 'Bongani Cele',
        role: 'Strategy Lead',
        location: 'Durban',
        bio: 'Data strategist who believes every pixel should be backed by insight. Ex-McKinsey, now building brands that matter.',
    },
    {
        name: 'Amahle Dube',
        role: 'Motion Designer',
        location: 'Pretoria',
        bio: 'Brings interfaces to life with purposeful animation. Her work has been featured at Design Indaba 3 years running.',
    },
];

const LOCATIONS = [
    {
        city: 'Johannesburg',
        address: 'The Zone @ Rosebank, 177 Oxford Road',
        area: 'Rosebank, Gauteng',
        timezone: 'SAST (UTC+2)',
    },
    {
        city: 'Cape Town',
        address: 'Workshop17, V&A Waterfront',
        area: 'Victoria & Alfred Waterfront',
        timezone: 'SAST (UTC+2)',
    },
];

const SOCIALS = [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
];

const INITIAL_FORM = {
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
};

export default function ConnectPage() {
    const pageRef = useRef(null);
    const [form, setForm] = useState(INITIAL_FORM);
    const [status, setStatus] = useState('idle');
    const [feedback, setFeedback] = useState('');
    useRevealAnimation(pageRef);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setFeedback('');
        try {
            const res = await submitContactForm(form);
            setStatus('success');
            setFeedback(
                res.mode === 'live'
                    ? 'Message received. Our team will respond within one business day.'
                    : 'Message saved locally (configure VITE_FORMS_ENDPOINT to route to your live inbox).'
            );
            setForm(INITIAL_FORM);
        } catch (err) {
            setStatus('error');
            setFeedback(err instanceof Error ? err.message : 'Unable to send message.');
        }
    };

    return (
        <div ref={pageRef}>
            <title>Connect — ZENTR</title>
            <section className="relative z-20 w-full min-h-[60vh] flex items-end glass-section border-b border-white/10">
                <div className="w-full grid grid-cols-1 md:grid-cols-4 px-6 md:px-8 pb-16 pt-32">
                    <div className="md:col-span-1">
                        <span className="font-mono text-red-500 text-xs block mb-4">/// CONNECT</span>
                    </div>
                    <div className="md:col-span-3">
                        <h1 className="text-5xl md:text-7xl font-syne font-medium text-white tracking-tight mb-6 reveal-hidden">
                            Let&apos;s Connect
                        </h1>
                        <p className="text-neutral-400 text-lg max-w-2xl leading-relaxed reveal-hidden">
                            Ready to build something extraordinary? Reach out and let&apos;s
                            start a conversation about your next project.
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative z-20 w-full glass-section border-b border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
                    <div className="p-6 md:p-12">
                        <span className="font-mono text-red-500 text-xs block mb-6">/// SEND A MESSAGE</span>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                            {/* Honeypot anti-spam field */}
                            <input
                                type="text"
                                name="honeypot"
                                tabIndex={-1}
                                autoComplete="off"
                                value={form.honeypot}
                                onChange={handleChange}
                                className="hidden"
                                aria-hidden="true"
                            />

                            {feedback && (
                                <div
                                    id="connect-form-feedback"
                                    role={status === 'error' ? 'alert' : 'status'}
                                    aria-live="polite"
                                    className={`p-3 rounded-lg text-xs border ${
                                        status === 'error'
                                            ? 'bg-red-500/10 border-red-500/30 text-red-300'
                                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                    }`}
                                >
                                    {feedback}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="connect-name" className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">Name</label>
                                    <input
                                        id="connect-name"
                                        name="name"
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={handleChange}
                                        aria-describedby={feedback ? 'connect-form-feedback' : undefined}
                                        placeholder="Your full name"
                                        className="w-full bg-transparent border-b border-white/20 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors placeholder:text-neutral-700"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="connect-email" className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">Email</label>
                                    <input
                                        id="connect-email"
                                        name="email"
                                        type="email"
                                        required
                                        value={form.email}
                                        onChange={handleChange}
                                        aria-describedby={feedback ? 'connect-form-feedback' : undefined}
                                        placeholder="you@company.co.za"
                                        className="w-full bg-transparent border-b border-white/20 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors placeholder:text-neutral-700"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="connect-subject" className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">Subject</label>
                                <input
                                    id="connect-subject"
                                    name="subject"
                                    type="text"
                                    required
                                    value={form.subject}
                                    onChange={handleChange}
                                    aria-describedby={feedback ? 'connect-form-feedback' : undefined}
                                    placeholder="Project brief / General enquiry"
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors placeholder:text-neutral-700"
                                />
                            </div>

                            <div>
                                <label htmlFor="connect-message" className="text-xs text-neutral-500 uppercase tracking-wider block mb-2">Message</label>
                                <textarea
                                    id="connect-message"
                                    name="message"
                                    rows="5"
                                    required
                                    value={form.message}
                                    onChange={handleChange}
                                    aria-describedby={feedback ? 'connect-form-feedback' : undefined}
                                    placeholder="Tell us about your project..."
                                    className="w-full bg-transparent border border-white/10 rounded-lg p-4 text-white text-sm focus:outline-none focus:border-red-500 transition-colors placeholder:text-neutral-700 resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="self-start px-8 py-3 bg-red-600 text-white rounded-full text-xs font-medium uppercase tracking-widest hover:bg-red-700 disabled:opacity-50 transition-colors shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                            >
                                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>

                    <div className="p-6 md:p-12">
                        <span className="font-mono text-red-500 text-xs block mb-6">/// OUR OFFICES</span>
                        <div className="space-y-6">
                            {LOCATIONS.map((loc) => (
                                <div
                                    key={loc.city}
                                    className="glass-card p-6 rounded-xl group hover:border-white/20 transition-all duration-300"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <h3 className="text-white font-syne text-xl font-medium group-hover:text-red-500 transition-colors">
                                            {loc.city}
                                        </h3>
                                        <span className="text-neutral-600 text-xs font-mono">{loc.timezone}</span>
                                    </div>
                                    <p className="text-neutral-400 text-sm mb-1">{loc.address}</p>
                                    <p className="text-neutral-600 text-xs">{loc.area}</p>
                                </div>
                            ))}

                            <div className="pt-6 border-t border-white/10">
                                <span className="text-xs text-neutral-500 uppercase tracking-wider block mb-4">Follow Us</span>
                                <div className="flex flex-wrap gap-3">
                                    {SOCIALS.map((social) => (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-2 border border-white/10 rounded-full text-xs text-neutral-400 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-300"
                                        >
                                            {social.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative z-20 w-full glass-section border-b border-white/10">
                <div className="p-6 md:p-12">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <span className="font-mono text-red-500 text-xs block mb-2">/// THE TEAM</span>
                            <h2 className="text-3xl md:text-4xl font-syne font-medium text-white tracking-tight reveal-hidden">
                                The Minds Behind ZENTR
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {TEAM.map((member) => (
                            <div
                                key={member.name}
                                className="glass-card p-6 rounded-xl group hover:border-white/20 transition-all duration-500 cursor-default"
                            >
                                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-mono text-lg text-white mb-6 group-hover:bg-red-500/20 group-hover:border-red-500/30 transition-all duration-300">
                                    {member.name.split(' ').map((n) => n[0]).join('')}
                                </div>

                                <h3 className="text-white font-syne font-medium text-lg mb-1 group-hover:text-red-500 transition-colors">
                                    {member.name}
                                </h3>
                                <div className="text-red-500/60 text-xs uppercase tracking-wider mb-1">
                                    {member.role}
                                </div>
                                <div className="text-neutral-600 text-xs mb-4">
                                    {member.location}
                                </div>
                                <p className="text-neutral-500 text-sm leading-relaxed">
                                    {member.bio}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
