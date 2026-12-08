import { useRef, useState, useEffect } from 'react';
import useRevealAnimation from '../hooks/useRevealAnimation';
import Footer from '../components/Footer/Footer';

const ARTICLES = [
    {
        id: 'design-systems-africa',
        date: '28 Feb 2026',
        category: 'Design Systems',
        title: 'Building Design Systems for the African Market',
        excerpt: 'Why Western design patterns fail in diverse South African contexts, and how we build systems that respect both Zulu cultural aesthetics and modern minimalism.',
        body: 'Design systems succeed when they mirror the real constraints and cultural richness of the people using them. Across Southern Africa, that means designing for multi-script clarity, high-contrast outdoor legibility, intermittent mobile connectivity, and expressive geometric rhythm rather than sterile minimalism.',
        author: 'Lerato Khumalo',
        readTime: '8 min read',
        featured: true,
    },
    {
        id: 'motion-language',
        date: '21 Feb 2026',
        category: 'Motion Design',
        title: 'The Language of Motion in Digital Interfaces',
        excerpt: 'How micro-animations create emotional connections and guide user behaviour without a single word.',
        body: 'Purposeful motion answers three questions for the user: where did this element come from, what just changed, and where should I look next? By pairing GPU-composited transforms with strict reduced-motion alternatives, teams achieve fluid choreography without sacrificing accessibility.',
        author: 'Andile Zulu',
        readTime: '5 min read',
        featured: false,
    },
    {
        id: 'typography-identity',
        date: '14 Feb 2026',
        category: 'Typography',
        title: 'Typography as Identity: Lessons from Johannesburg Street Art',
        excerpt: 'The vibrant lettering of Braamfontein and Maboneng taught us more about brand identity than any design school.',
        body: 'Walk through Braamfontein and you immediately see how scale, rhythm, and unapologetic contrast command attention. Translating that typographic confidence to responsive fluid clamps gives digital products an unmistakable voice.',
        author: 'Mpho Sithole',
        readTime: '6 min read',
        featured: false,
    },
    {
        id: 'data-driven-creativity',
        date: '07 Feb 2026',
        category: 'Strategy',
        title: 'When Data Meets Creativity: A South African Perspective',
        excerpt: 'Balancing analytics with intuition in markets where user behaviour defies global assumptions.',
        body: 'Funnels tell you where drop-off happens, but qualitative conversations explain why. Combining telemetry with in-person usability testing across Johannesburg, Cape Town, and Durban uncovers high-leverage UX wins that global benchmarks overlook.',
        author: 'Palesa Mokoena',
        readTime: '7 min read',
        featured: true,
    },
    {
        id: 'sustainable-web',
        date: '01 Feb 2026',
        category: 'Engineering',
        title: 'Designing for Low-Bandwidth Africa',
        excerpt: "Performance isn't a luxury. Building experiences that work on 2G networks and decade-old devices in rural KwaZulu-Natal.",
        body: 'Every kilobyte of JavaScript has a real monetary cost on prepaid mobile data. Route-level code splitting, inline SVGs, system font fallbacks, and aggressive asset budgets turn performance into an inclusion superpower.',
        author: 'Andile Zulu',
        readTime: '10 min read',
        featured: false,
    },
    {
        id: 'glassmorphism-dark',
        date: '25 Jan 2026',
        category: 'Visual Design',
        title: 'The Rise of Dark Glassmorphism in Enterprise Design',
        excerpt: 'Why dark, frosted-glass interfaces signal trust and sophistication — and how to implement them without killing performance.',
        body: 'Layering translucent surfaces over subtle ambient light creates clear spatial hierarchy. The secret to keeping frame rates smooth is limiting backdrop-filter regions to key structural panels and preserving strong WCAG text contrast.',
        author: 'Lerato Khumalo',
        readTime: '4 min read',
        featured: false,
    },
];

export default function JournalPage() {
    const pageRef = useRef(null);
    const [activeArticle, setActiveArticle] = useState(null);
    useRevealAnimation(pageRef);

    useEffect(() => {
        if (!activeArticle) return undefined;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setActiveArticle(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [activeArticle]);

    return (
        <div ref={pageRef}>
            <title>Journal — ZENTR</title>
            <section className="relative z-20 w-full min-h-[60vh] flex items-end glass-section border-b border-white/10">
                <div className="w-full grid grid-cols-1 md:grid-cols-4 px-6 md:px-8 pb-16 pt-32">
                    <div className="md:col-span-1">
                        <span className="font-mono text-red-500 text-xs block mb-4">/// JOURNAL</span>
                    </div>
                    <div className="md:col-span-3">
                        <h1 className="text-5xl md:text-7xl font-syne font-medium text-white tracking-tight mb-6 reveal-hidden">
                            Journal
                        </h1>
                        <p className="text-neutral-400 text-lg max-w-2xl leading-relaxed reveal-hidden">
                            Insights, reflections, and technical explorations from the ZENTR team.
                            Where strategy meets craft.
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative z-20 w-full glass-section border-b border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {ARTICLES.map((article) => (
                        <button
                            key={article.id}
                            type="button"
                            onClick={() => setActiveArticle(article)}
                            className={`text-left group relative border-b border-r border-white/10 p-6 md:p-8 flex flex-col justify-between cursor-pointer hover:bg-white/[0.02] transition-all duration-500 ${article.featured ? 'md:row-span-2 min-h-[400px]' : 'min-h-[280px]'}`}
                        >
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-neutral-600 text-xs font-mono">{article.date}</span>
                                    <span className="text-xs font-mono text-red-500/60 uppercase tracking-wider px-3 py-1 border border-red-500/20 rounded-full">
                                        {article.category}
                                    </span>
                                </div>

                                <h3 className={`text-white font-syne font-medium tracking-tight mb-4 group-hover:text-red-500 transition-colors ${article.featured ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}`}>
                                    {article.title}
                                </h3>

                                <p className="text-neutral-500 text-sm leading-relaxed">
                                    {article.excerpt}
                                </p>
                            </div>

                            <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/5 w-full">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center font-mono text-[10px] text-white">
                                        {article.author.split(' ').map((n) => n[0]).join('')}
                                    </div>
                                    <span className="text-neutral-400 text-xs">{article.author}</span>
                                </div>
                                <span className="text-neutral-600 text-xs">{article.readTime}</span>
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/0 to-transparent group-hover:via-red-500/50 transition-all duration-500" />
                        </button>
                    ))}
                </div>
            </section>

            {activeArticle && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="article-modal-title"
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                    onClick={() => setActiveArticle(null)}
                >
                    <article
                        className="w-full max-w-2xl bg-neutral-950 border border-white/15 rounded-2xl p-6 md:p-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                                <span className="font-mono text-xs text-red-500 uppercase tracking-widest">
                                    {activeArticle.category} &middot; {activeArticle.date}
                                </span>
                                <h2 id="article-modal-title" className="text-2xl md:text-3xl font-syne font-medium text-white mt-2">
                                    {activeArticle.title}
                                </h2>
                            </div>
                            <button
                                type="button"
                                aria-label="Close article"
                                onClick={() => setActiveArticle(null)}
                                className="px-3 py-1 rounded-full border border-white/15 text-xs font-mono text-neutral-400 hover:text-white"
                            >
                                ESC
                            </button>
                        </div>
                        <p className="text-neutral-400 text-sm italic mb-4">{activeArticle.excerpt}</p>
                        <p className="text-neutral-200 text-sm leading-relaxed mb-8">{activeArticle.body}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-neutral-400">
                            <span>By {activeArticle.author} &middot; {activeArticle.readTime}</span>
                            <button
                                type="button"
                                onClick={() => setActiveArticle(null)}
                                className="font-mono uppercase tracking-widest text-neutral-300 hover:text-white"
                            >
                                Close
                            </button>
                        </div>
                    </article>
                </div>
            )}

            <Footer />
        </div>
    );
}
