export default function ServiceCard({ api, onDelete }: { api: any, onDelete: (id: number) => void }) {
    return (
        <div className="group bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-100 dark:border-neutral-800 p-8 shadow-sm hover:shadow-2xl transition-all duration-500">
            <div className="flex items-start justify-between mb-10">
                <div className="overflow-hidden">
                    <div className="flex items-center gap-2 mb-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${api.status === 'Up' ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.5)]'} animate-pulse`} />
                        <a href={api.url} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors">
                            <h4 className="font-black text-neutral-800 dark:text-neutral-100 truncate text-xl tracking-tighter uppercase">{api.name}</h4>
                        </a>
                    </div>
                    <a href={api.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-neutral-400 font-mono truncate tracking-tight hover:underline">
                        {api.url}
                    </a>
                </div>
                <button onClick={() => onDelete(api.id)} className="text-neutral-100 hover:text-rose-500 transition-colors p-2">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
            </div>

            <div className="space-y-6">
                <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">Performance</span>
                    <span className="text-sm font-black text-neutral-900 dark:text-white font-mono">{api.logs[0]?.response_time ?? '--'}ms</span>
                </div>
                <div className="flex gap-1 h-12 items-end">
                    {api.logs.slice(0, 20).reverse().map((log: any, i: number) => (
                        <div key={i} title={`${log.response_time}ms`} className={`flex-1 rounded-sm transition-all hover:opacity-100 ${log.status_code && log.status_code < 400 ? 'bg-emerald-500/10 h-1/2 hover:bg-emerald-500/40' : 'bg-rose-500 h-full'}`} />
                    ))}
                </div>
                <div className="pt-2 flex justify-between items-center border-t border-neutral-50 dark:border-neutral-800">
                    <span className={`text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest ${api.status === 'Up' ? 'text-emerald-600 bg-emerald-500/5' : 'text-rose-600 bg-rose-500/5'}`}>{api.status}</span>
                    <span className="text-[9px] font-bold text-neutral-300 uppercase italic tracking-tighter">Live Monitor</span>
                </div>
            </div>
        </div>
    );
}