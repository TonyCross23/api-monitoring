import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

// Data Types
interface Log {
    id: number;
    status_code: number | null;
    response_time: number;
    checked_at: string;
}

interface Endpoint {
    id: number;
    name: string;
    url: string;
    status: string;
    logs: Log[];
}

interface Props {
    endpoints: Endpoint[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
    },
];

export default function Dashboard({ endpoints = [] }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        url: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/endpoints', {
            onSuccess: () => reset()
        });
    };

    const deleteEndpoint = (id: number) => {
        if (confirm('ဒီ API ကို စောင့်ကြည့်စာရင်းထဲက ဖျက်မှာ သေချာပါသလား?')) {
            router.delete(`/endpoints/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="API Monitor" />

            <div className="flex flex-col gap-6 p-6 font-sans max-w-7xl mx-auto">

                {/* --- Form Section --- */}
                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white p-6 dark:bg-neutral-900 shadow-sm transition-all">
                    <h3 className="mb-4 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400">Register New API</h3>
                    <form onSubmit={submit} className="flex flex-wrap gap-4 items-end">
                        <div className="flex-1 min-w-[200px]">
                            <label className="text-[10px] font-bold text-neutral-500 mb-1.5 block uppercase">Display Name</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                className="w-full rounded-xl border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm dark:border-neutral-700 dark:bg-neutral-800 focus:border-neutral-900 focus:ring-0 outline-none transition"
                                placeholder="e.g. My Backend API"
                            />
                            {errors.name && <p className="mt-1 text-[10px] text-rose-500">{errors.name}</p>}
                        </div>
                        <div className="flex-[2] min-w-[300px]">
                            <label className="text-[10px] font-bold text-neutral-500 mb-1.5 block uppercase">Endpoint URL</label>
                            <input
                                type="url"
                                value={data.url}
                                onChange={e => setData('url', e.target.value)}
                                className="w-full rounded-xl border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm dark:border-neutral-700 dark:bg-neutral-800 focus:border-neutral-900 focus:ring-0 outline-none transition"
                                placeholder="https://api.yourdomain.com/health"
                            />
                            {errors.url && <p className="mt-1 text-[10px] text-rose-500">{errors.url}</p>}
                        </div>
                        <button
                            disabled={processing}
                            className="rounded-xl bg-neutral-950 px-8 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition disabled:opacity-50 h-[42px]"
                        >
                            {processing ? 'Connecting...' : 'Add API'}
                        </button>
                    </form>
                </div>

                {/* --- API Monitoring Cards --- */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {endpoints && endpoints.length > 0 ? (
                        endpoints.map((api) => (
                            <div key={api.id} className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 hover:shadow-xl transition-all duration-300">
                                <div className="mb-6 flex items-start justify-between">
                                    <div className="flex-1 overflow-hidden">
                                        <div className="flex items-center gap-2">
                                            <div className={`h-2.5 w-2.5 rounded-full animate-pulse ${api.status === 'Up' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                            <h4 className="font-bold text-neutral-800 dark:text-neutral-100 truncate text-base">{api.name}</h4>
                                        </div>
                                        <p className="mt-1 text-[10px] text-neutral-400 font-mono truncate">{api.url}</p>
                                    </div>
                                    <button
                                        onClick={() => deleteEndpoint(api.id)}
                                        className="text-neutral-300 hover:text-rose-500 transition-colors ml-4 p-1 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg"
                                    >
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </button>
                                </div>

                                {/* System Health Grid */}
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Health History</span>
                                        <span className="text-[9px] text-neutral-300 font-mono">Last 10 Checks</span>
                                    </div>

                                    <div className="flex gap-1.5 h-8">
                                        {api.logs && api.logs.length > 0 ? (
                                            [...api.logs].reverse().map((log, idx) => {
                                                let bgColor = 'bg-emerald-500/20';
                                                if (log.status_code && log.status_code >= 400 || log.status_code === 500) {
                                                    bgColor = 'bg-rose-500';
                                                } else if (log.response_time > 800) {
                                                    bgColor = 'bg-emerald-600';
                                                } else if (log.response_time > 400) {
                                                    bgColor = 'bg-emerald-500/60';
                                                } else {
                                                    bgColor = 'bg-emerald-500/30';
                                                }

                                                return (
                                                    <div
                                                        key={log.id || idx}
                                                        title={`${log.response_time}ms at ${new Date(log.checked_at).toLocaleTimeString()}`}
                                                        className={`flex-1 rounded-[3px] transition-all hover:scale-110 cursor-help ${bgColor}`}
                                                    />
                                                );
                                            })
                                        ) : (
                                            <div className="w-full flex justify-center items-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-lg bg-neutral-50/50 dark:bg-neutral-800/50">
                                                <span className="text-[9px] text-neutral-400 italic">Waiting for logs...</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Bottom Status & MS */}
                                    <div className="flex justify-between items-center pt-2 border-t border-neutral-100 dark:border-neutral-800">
                                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                                            api.status === 'Up' 
                                            ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10' 
                                            : 'text-rose-600 bg-rose-50 dark:bg-rose-500/10'
                                        }`}>
                                            {api.status === 'Up' ? '● Stable' : '● Critical'}
                                        </span>
                                        <span className="text-neutral-500 font-mono text-[10px] font-bold">
                                            {api.logs && api.logs.length > 0 ? `${api.logs[0].response_time}ms` : '--'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-24 text-center rounded-3xl border-2 border-dashed border-neutral-100 dark:border-neutral-800">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 mb-4">
                                <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H3m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <p className="text-sm text-neutral-400 font-medium italic">No APIs registered yet. Start by adding one above.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}