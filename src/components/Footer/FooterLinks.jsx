import { memo } from 'react';
import { Link } from 'react-router-dom';

const SITEMAP_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'Experiment', to: '/experiment' },
    { label: 'Studies', to: '/studies' },
    { label: 'Journal', to: '/journal' },
    { label: 'Connect', to: '/connect' },
];

const SOCIAL_LINKS = [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
];

export default memo(function FooterLinks() {
    return (
        <>
            <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
                    Sitemap
                </h4>
                <ul className="space-y-3">
                    {SITEMAP_LINKS.map((link) => (
                        <li key={link.label}>
                            <Link
                                to={link.to}
                                className="text-neutral-500 text-sm hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
                    Socials
                </h4>
                <ul className="space-y-3">
                    {SOCIAL_LINKS.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-500 text-sm hover:text-white transition-colors"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
});
