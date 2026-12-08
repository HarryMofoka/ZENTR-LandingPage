import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <section className="relative z-20 min-h-screen flex flex-col items-center justify-center text-center px-6 glass-section">
            <title>404 — ZENTR</title>
            <span className="font-mono text-red-500 text-xs tracking-widest mb-4">/// 404</span>
            <h1 className="text-5xl md:text-7xl font-syne font-medium text-white tracking-tight mb-6">
                Signal Lost
            </h1>
            <p className="text-neutral-400 text-base max-w-md mb-8">
                The route you requested does not exist within the ZENTR system.
            </p>
            <Link
                to="/"
                className="px-8 py-3 bg-red-600 text-white rounded-full text-xs font-medium uppercase tracking-widest hover:bg-red-700 transition-colors"
            >
                Return Home
            </Link>
        </section>
    );
}
