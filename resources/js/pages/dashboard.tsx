// resources/js/pages/dashboard.tsx
import Pagination from '@/components/monitor/Pagination';
import ServiceCard from '@/components/monitor/ServiceCard';
import ServiceRow from '@/components/monitor/ServiceRow';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useEffect, useState } from 'react';

export default function Dashboard({ endpoints }: any) {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const endpointData = endpoints.data || [];

    useEffect(() => {
        const interval = setInterval(() => {
            router.visit(window.location.pathname, {
                method: 'get', replace: true, preserveScroll: true, preserveState: true, only: ['endpoints'],
            });
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    const { data, setData, post, processing, errors, reset } = useForm({ name: '', url: '' });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/endpoints', { onSuccess: () => { reset(); setIsModalOpen(false); } });
    };

    const deleteEndpoint = (id: number) => {
        if (confirm('ဖျက်မှာ သေချာပါသလား?')) router.delete(`/endpoints/${id}`);
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '#' }]}>
            <Head title="API Monitor" />
            <div className="p-6 max-w-7xl mx-auto w-full space-y-8">
                
                {/* Header */}
                <div className="flex justify-between items-end border-b border-neutral-100 dark:border-neutral-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-black text-neutral-900 dark:text-white uppercase tracking-tighter">Monitoring</h1>
                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mt-1 flex items-center gap-2">
                            Live: {endpoints.total} Services
                        </p>
                    </div>
                    <div className="flex gap-3">
                        {/* Mode Switchers */}
                        <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
                            <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white dark:bg-neutral-700 shadow-sm text-neutral-900 dark:text-white' : 'text-neutral-400'}`}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>
                            </button>
                            <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white dark:bg-neutral-700 shadow-sm text-neutral-900 dark:text-white' : 'text-neutral-400'}`}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" /></svg>
                            </button>
                        </div>
                        <button onClick={() => setIsModalOpen(true)} className="bg-neutral-950 dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">Add Service</button>
                    </div>
                </div>

                {/* Content */}
                <div className="w-full">
                    {endpointData.length > 0 ? (
                        <>
                            {viewMode === 'grid' ? (
                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {endpointData.map((api: any) => (
                                        <ServiceCard key={api.id} api={api} onDelete={deleteEndpoint} />
                                    ))}
                                </div>
                            ) : (
                                <div className="overflow-hidden rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm">
                                    <table className="w-full text-left">
                                        <thead className="bg-neutral-50/50 dark:bg-neutral-800/50">
                                            <tr>
                                                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400">Status</th>
                                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400">Service</th>
                                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 hidden md:table-cell text-center">History</th>
                                                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-400 text-right">Latency</th>
                                                <th className="px-8 py-5 w-20"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                            {endpointData.map((api: any) => (
                                                <ServiceRow key={api.id} api={api} onDelete={deleteEndpoint} />
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {/* Pagination Component */}
                            <Pagination links={endpoints.links} />
                        </>
                    ) : (
                        <div className="py-40 text-center border-2 border-dashed border-neutral-100 dark:border-neutral-800 rounded-[3rem]">No Endpoints</div>
                    )}
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/20 backdrop-blur-md">
                    <div className="w-full max-w-md bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-10">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-2xl font-black uppercase tracking-tighter">New Service</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-neutral-300 hover:text-neutral-900"><svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" /></svg></button>
                        </div>
                        <form onSubmit={submit} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Service Name</label>
                                <input autoFocus value={data.name} onChange={e => setData('name', e.target.value)} className="w-full rounded-2xl border-neutral-200 bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-700 px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white transition-all" />
                                {errors.name && <p className="text-[10px] text-rose-500 font-bold">{errors.name}</p>}
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Endpoint URL</label>
                                <input value={data.url} onChange={e => setData('url', e.target.value)} className="w-full rounded-2xl border-neutral-200 bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-700 px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white transition-all" />
                                {errors.url && <p className="text-[10px] text-rose-500 font-bold">{errors.url}</p>}
                            </div>
                            <button disabled={processing} className="w-full bg-neutral-950 dark:bg-white text-white dark:text-black py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl disabled:opacity-50">
                                {processing ? 'Registering...' : 'Start Monitoring'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}