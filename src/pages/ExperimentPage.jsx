import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useRevealAnimation from '../hooks/useRevealAnimation';
import Footer from '../components/Footer/Footer';

const PROJECTS = [
    {
        id: 'karoo-dunes',
        category: 'Identity',
        title: 'Karoo Dunes',
        description: 'A brand identity system inspired by the shifting sands of the Great Karoo. Adaptive, resilient, and endlessly evolving.',
        details: 'Built around parametric typography and generative colour palettes derived from twilight desert light. Delivered modular brand guidelines, motion idents, and a tokenised Figma library across 14 digital touchpoints.',
        deliverables: ['Generative Identity System', 'Motion Guidelines', 'Design Token Library'],
        gradient: 'from-amber-900/40 via-orange-800/30 to-neutral-900',
        accent: 'bg-amber-500',
    },
    {
        id: 'table-mountain',
        category: 'Interface',
        title: 'Table Mountain Rebrand',
        description: "Digital presence overhaul for Cape Town's iconic landmark. Merging heritage with cutting-edge interaction design.",
        details: 'Re-architected the visitor booking flow with live weather telemetry, interactive cableway elevation previews, and accessible mobile ticketing—cutting average booking time by 52%.',
        deliverables: ['Interactive Web Platform', 'Live Telemetry UI', 'Accessible Ticketing UX'],
        gradient: 'from-emerald-900/40 via-teal-800/30 to-neutral-900',
        accent: 'bg-emerald-500',
    },
    {
        id: 'kalahari-grid',
        category: 'System',
        title: 'Kalahari Grid',
        description: 'A modular design system built for scale. From Johannesburg startups to global enterprises — one grid to rule them all.',
        details: 'Engineered 60+ WCAG AA accessible React components backed by CSS custom properties, automated visual regression tests, and strict zero-runtime styling overhead.',
        deliverables: ['Component Library', 'CSS Token Architecture', 'Documentation Portal'],
        gradient: 'from-red-900/40 via-rose-800/30 to-neutral-900',
        accent: 'bg-red-500',
    },
    {
        id: 'drakensberg-motion',
        category: 'Motion',
        title: 'Drakensberg Motion',
        description: 'Cinematic micro-animations inspired by the dramatic peaks and valleys of the Drakensberg mountain range.',
        details: 'Crafted a physics-based easing library tuned for 60 FPS GPU compositing with built-in prefers-reduced-motion fallbacks for every transition primitive.',
        deliverables: ['Motion Primitives', 'Interactive Prototypes', 'Reduced-Motion Spec'],
        gradient: 'from-blue-900/40 via-indigo-800/30 to-neutral-900',
        accent: 'bg-blue-500',
    },
    {
        id: 'soweto-pulse',
        category: 'Experience',
        title: 'Soweto Pulse',
        description: 'An immersive digital experience capturing the vibrant energy, rhythm, and cultural heartbeat of Soweto.',
        details: 'Combined spatial audio stories, archival street photography, and offline-first caching so visitors can explore cultural landmarks even on constrained mobile connections.',
        deliverables: ['Interactive Editorial', 'Offline-First PWA', 'Spatial Audio Storytelling'],
        gradient: 'from-purple-900/40 via-violet-800/30 to-neutral-900',
        accent: 'bg-purple-500',
    },
    {
        id: 'cape-winelands',
        category: 'Strategy',
        title: 'Cape Winelands',
        description: "Data-driven brand strategy for South Africa's premier wine region. Blending tradition with digital sophistication.",
        details: 'Unified tasting-room bookings, export provenance tracking, and cellar-door commerce into a cohesive multi-estate digital flagship.',
        deliverables: ['Digital Strategy', 'Multi-Estate Commerce', 'Analytics Instrumentation'],
        gradient: 'from-rose-900/40 via-pink-800/30 to-neutral-900',
        accent: 'bg-rose-500',
    },
];

export default function ExperimentPage() {
    const pageRef = useRef(null);
    const [activeProject, setActiveProject] = useState(null);
    useRevealAnimation(pageRef);

    useEffect(() => {
        if (!activeProject) return undefined;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setActiveProject(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [activeProject]);

    return (
        <div ref={pageRef}>
            <title>Experiments — ZENTR</title>
            <section className="relative z-20 w-full min-h-[60vh] flex items-end glass-section border-b border-white/10">
                <div className="w-full grid grid-cols-1 md:grid-cols-4 px-6 md:px-8 pb-16 pt-32">
                    <div className="md:col-span-1">
                        <span className="font-mono text-red-500 text-xs block mb-4">/// EXPERIMENT</span>
                    </div>
                    <div className="md:col-span-3">
                        <h1 className="text-5xl md:text-7xl font-syne font-medium text-white tracking-tight mb-6 reveal-hidden">
                            Design Experiments
                        </h1>
                        <p className="text-neutral-400 text-lg max-w-2xl leading-relaxed reveal-hidden">
                            Exploring the boundaries between static design and fluid motion.
                            Each experiment pushes the limits of what digital experiences can become.
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative z-20 w-full glass-section border-b border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {PROJECTS.map((project) => (
                        <button
                            key={project.id}
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="text-left group relative border-b border-r border-white/10 p-6 md:p-8 flex flex-col hover:bg-white/[0.03] transition-all duration-500 cursor-pointer"
                        >
                            <div className={`w-full aspect-[4/3] rounded-lg mb-6 bg-gradient-to-br ${project.gradient} border border-white/5 overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-500`}>
                                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
                                <div className={`absolute bottom-0 right-0 w-16 h-16 ${project.accent}/20 rounded-tl-full group-hover:w-24 group-hover:h-24 transition-all duration-500`} />
                            </div>

                            <div className="flex items-center gap-2 mb-3">
                                <div className={`w-2 h-2 rounded-full ${project.accent}`} />
                                <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                                    {project.category}
                                </span>
                            </div>

                            <h3 className="text-xl text-white font-medium font-syne tracking-tight mb-2 group-hover:text-red-500 transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="flex items-center gap-2 text-xs text-neutral-600 group-hover:text-white transition-colors">
                                <span className="uppercase tracking-widest">View Project</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7l7 7l-7 7" />
                                </svg>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {activeProject && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                    onClick={() => setActiveProject(null)}
                >
                    <div
                        className="w-full max-w-2xl bg-neutral-950 border border-white/15 rounded-2xl p-6 md:p-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                                <span className="font-mono text-xs text-red-500 uppercase tracking-widest">
                                    /// {activeProject.category}
                                </span>
                                <h2 id="project-modal-title" className="text-2xl md:text-3xl font-syne font-medium text-white mt-1">
                                    {activeProject.title}
                                </h2>
                            </div>
                            <button
                                type="button"
                                aria-label="Close project details"
                                onClick={() => setActiveProject(null)}
                                className="px-3 py-1 rounded-full border border-white/15 text-xs font-mono text-neutral-400 hover:text-white hover:border-white/40"
                            >
                                ESC
                            </button>
                        </div>
                        <p className="text-neutral-300 text-sm leading-relaxed mb-6">{activeProject.details}</p>
                        <div className="mb-8">
                            <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-3">Deliverables</div>
                            <div className="flex flex-wrap gap-2">
                                {activeProject.deliverables.map((item) => (
                                    <span key={item} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-neutral-300">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                            <Link
                                to="/connect"
                                className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-full text-xs uppercase tracking-widest transition-colors"
                            >
                                Discuss Similar Project
                            </Link>
                            <button
                                type="button"
                                onClick={() => setActiveProject(null)}
                                className="text-xs font-mono text-neutral-400 hover:text-white uppercase tracking-widest"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
