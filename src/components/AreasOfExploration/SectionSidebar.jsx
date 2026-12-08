import { Link } from 'react-router-dom';

export default function SectionSidebar({
    label,
    title,
    description,
    buttonText,
    buttonVariant = 'outline',
    to,
    onClick,
}) {
    const buttonClasses =
        buttonVariant === 'solid'
            ? 'w-max px-6 py-3 bg-red-600 text-white rounded-full text-xs font-medium uppercase tracking-widest hover:bg-red-700 transition-colors shadow-[0_0_20px_rgba(239,68,68,0.4)] inline-block text-center'
            : 'w-max px-6 py-2 border border-white/10 rounded-full text-xs font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-colors inline-block text-center';

    return (
        <div className="p-6 md:p-8 md:col-span-1 flex flex-col justify-between h-full min-h-[280px] md:min-h-[400px] bg-white/[0.01]">
            <div>
                <span className="font-mono text-red-500 text-xs block mb-4">
                    {label}
                </span>
                <h2 className="text-3xl font-syne tracking-tight text-white mb-4 font-medium reveal-hidden">
                    {title}
                </h2>
                <p className="text-neutral-400 text-sm leading-relaxed mb-8 reveal-hidden">
                    {description}
                </p>
            </div>

            {buttonText && (
                to ? (
                    <Link to={to} className={buttonClasses}>
                        {buttonText}
                    </Link>
                ) : (
                    <button type="button" onClick={onClick} className={buttonClasses}>
                        {buttonText}
                    </button>
                )
            )}
        </div>
    );
}
