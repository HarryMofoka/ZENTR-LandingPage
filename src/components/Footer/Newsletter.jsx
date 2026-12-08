import { memo, useState } from 'react';
import { submitNewsletter } from '../../services/forms';

export default memo(function Newsletter() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const [feedback, setFeedback] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setFeedback('');
        try {
            const res = await submitNewsletter({ email });
            setStatus('success');
            setFeedback(
                res.mode === 'live'
                    ? 'Subscribed! Watch your inbox for our next dispatch.'
                    : 'Subscribed locally (configure VITE_FORMS_ENDPOINT for live mailing list sync).'
            );
            setEmail('');
        } catch (err) {
            setStatus('error');
            setFeedback(err instanceof Error ? err.message : 'Unable to subscribe.');
        }
    };

    return (
        <div className="col-span-2 md:col-span-2">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
                Newsletter
            </h4>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                <label htmlFor="zentr-newsletter-email" className="sr-only">
                    Email address for newsletter
                </label>
                <input
                    id="zentr-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby={feedback ? 'newsletter-feedback' : undefined}
                    placeholder="Enter your email"
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white text-sm focus:outline-none focus:border-red-500 transition-colors placeholder:text-neutral-700"
                />

                {feedback && (
                    <p
                        id="newsletter-feedback"
                        role={status === 'error' ? 'alert' : 'status'}
                        aria-live="polite"
                        className={`text-xs ${status === 'error' ? 'text-red-400' : 'text-emerald-400'}`}
                    >
                        {feedback}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="self-start text-xs text-neutral-400 uppercase tracking-widest hover:text-white disabled:opacity-50 transition-colors flex items-center gap-2"
                >
                    {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 12h14m-7-7l7 7l-7 7"
                        />
                    </svg>
                </button>
            </form>
        </div>
    );
});
