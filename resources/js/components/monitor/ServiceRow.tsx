export default function ServiceRow({ api, onDelete }: { api: any, onDelete: (id: number) => void }) {
    return (
        <tr className="group hover:bg-neutral-50/30 dark:hover:bg-neutral-800/30 transition-colors">
            <td className="px-8 py-6">
                <div className={`h-2.5 w-2.5 rounded-full ${api.status === 'Up' ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`} />
            </td>
            <td className="px-6 py-6">
                <a href={api.url} target="_blank" rel="noopener noreferrer" className="group/link">
                    <div className="font-bold text-neutral-800 dark:text-neutral-200 group-hover/link:text-emerald-500 transition-colors">{api.name}</div>
                    <div className="text-[10px] text-neutral-400 font-mono truncate max-w-[150px] md:max-w-xs">{api.url}</div>
                </a>
            </td>
            <td className="px-6 py-6 hidden md:table-cell">
                <div className="flex gap-1 justify-center h-4">
                    {api.logs.slice(0, 25).reverse().map((log: any, i: number) => (
                        <div key={i} className={`w-1 rounded-full ${log.status_code && log.status_code < 400 ? 'bg-emerald-500/20' : 'bg-rose-500'}`} />
                    ))}
                </div>
            </td>
            <td className="px-6 py-6 text-right">
                <span className="font-black text-xs text-neutral-700 dark:text-neutral-300 font-mono">{api.logs[0]?.response_time ?? '--'}ms</span>
            </td>
            <td className="px-8 py-6 text-right">
                <button onClick={() => onDelete(api.id)} className="text-neutral-200 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
            </td>
        </tr>
    );
}