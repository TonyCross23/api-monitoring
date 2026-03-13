import { router } from '@inertiajs/react';

export default function Pagination({ links }: { links: any[] }) {
    if (links.length <= 3) return null;

    return (
        <div className="mt-12 flex justify-center items-center gap-1">
            {links.map((link, i) => (
                <button
                    key={i}
                    disabled={!link.url || link.active}
                    onClick={() => router.get(link.url)}
                    className={`px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all
                        ${link.active 
                            ? 'bg-neutral-950 dark:bg-white text-white dark:text-black shadow-lg scale-110' 
                            : 'bg-white dark:bg-neutral-900 text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-100 dark:border-neutral-800'
                        } ${!link.url && 'opacity-20 cursor-not-allowed'}`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}