"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, Phone, MessageSquare, CheckCircle, Clock, Trash2, ChevronRight, ChevronLeft } from "lucide-react";

const ITEMS_PER_PAGE = 20;

export function ConsultationsManager() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    setLoading(true);
    const res = await fetch('/api/consultations');
    if (res.ok) setRequests(await res.json());
    setLoading(false);
  };

  const handleStatusChange = async (id: number, status: string) => {
    const res = await fetch(`/api/consultations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("آیا از حذف این درخواست مطمئن هستید؟")) {
      const res = await fetch(`/api/consultations/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setRequests(requests.filter(r => r.id !== id));
      }
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return alert("هیچ درخواستی انتخاب نشده است.");
    if (confirm(`آیا از حذف ${selectedIds.length} درخواست انتخاب شده مطمئن هستید؟`)) {
      const res = await fetch('/api/consultations', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: selectedIds }),
      });
      if (res.ok) {
        setRequests(requests.filter(r => !selectedIds.includes(r.id)));
        setSelectedIds([]);
      }
    }
  };

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    const pageIds = currentRequests.map(r => r.id);
    if (pageIds.every(id => selectedIds.includes(id))) {
      setSelectedIds(prev => prev.filter(id => !pageIds.includes(id)));
    } else {
      setSelectedIds(prev => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  if (loading) {
    return <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>;
  }

  // لاجیک صفحه‌بندی
  const totalPages = Math.ceil(requests.length / ITEMS_PER_PAGE);
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentRequests = requests.slice(indexOfFirstItem, indexOfLastItem);
  const isAllSelected = currentRequests.length > 0 && currentRequests.every(r => selectedIds.includes(r.id));

  return (
    <div className="mt-8 flex flex-col gap-4">

      {/* نوار ابزار بالای لیست (حذف گروهی) */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between p-3 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
          <span className="text-sm text-red-600 dark:text-red-400 font-medium">{selectedIds.length} درخواست انتخاب شده است</span>
          <button onClick={handleBulkDelete} className="flex items-center gap-1 px-3 py-1.5 text-xs text-white bg-red-500 hover:bg-red-600 rounded-lg">
            <Trash2 className="w-3.5 h-3.5" /> حذف انتخاب شده‌ها
          </button>
        </div>
      )}

      {/* هدر جدول (انتخاب همه) */}
      {currentRequests.length > 0 && (
        <div className="flex items-center gap-4 px-5 py-2 border-b border-black/10 dark:border-white/10">
          <input
            type="checkbox"
            checked={isAllSelected}
            onChange={toggleSelectAll}
            className="w-4 h-4 rounded border-neutral-300 text-vercel-develop focus:ring-vercel-develop cursor-pointer"
          />
          <span className="text-xs font-medium text-neutral-500">انتخاب همه در این صفحه</span>
        </div>
      )}

      {/* لیست درخواست‌ها */}
      {currentRequests.length === 0 ? (
        <div className="text-center py-10 text-neutral-500">هیچ درخواستی یافت نشد.</div>
      ) : (
        currentRequests.map((req) => (
          <div key={req.id} className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-zinc-950 transition-colors ${selectedIds.includes(req.id) ? 'shadow-[0px_0px_0px_1px_rgba(239,68,68,0.3)]' : 'shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]'}`}>

            <div className="flex items-start gap-4 flex-1">
              <input
                type="checkbox"
                checked={selectedIds.includes(req.id)}
                onChange={() => toggleSelect(req.id)}
                className="w-4 h-4 mt-1 rounded border-neutral-300 text-vercel-develop focus:ring-vercel-develop cursor-pointer"
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-vercel-black dark:text-vercel-white">{req.name}</h3>
                  {req.status === 'new' ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 text-xs text-orange-500 bg-orange-50 dark:bg-orange-950/30 rounded-full">
                      <Clock className="w-3 h-3" /> جدید
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 px-2 py-0.5 text-xs text-green-500 bg-green-50 dark:bg-green-950/30 rounded-full">
                      <CheckCircle className="w-3 h-3" /> انجام شد
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-500 mb-3">{new Date(req.created_at).toLocaleString('fa-IR')}</p>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-neutral-400">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {req.phone}</span>
                  {req.email && <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {req.email}</span>}
                  <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> {req.service}</span>
                </div>

                {req.message && (
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-3 bg-neutral-50 dark:bg-zinc-900/50 p-3 rounded-md border border-black/5 dark:border-white/5">
                    {req.message}
                  </p>
                )}
              </div>
            </div>

            <div className="md:w-48 flex md:flex-col gap-2 md:items-end">
              {req.status === 'new' && (
                <button
                  onClick={() => handleStatusChange(req.id, 'done')}
                  className="w-full md:w-auto text-xs text-white bg-green-500 hover:bg-green-600 px-3 py-2 rounded-lg transition-colors"
                >
                  انجام شد
                </button>
              )}
              <button
                onClick={() => handleDelete(req.id)}
                className="w-full md:w-auto text-xs text-red-500 border border-red-500/30 hover:bg-red-50 dark:hover:bg-red-950/30 px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> حذف
              </button>
            </div>
          </div>
        ))
      )}

      {/* نوار صفحه‌بندی پایین */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] disabled:opacity-30 transition-opacity"
          >
            <ChevronRight className="w-4 h-4 text-vercel-black dark:text-vercel-white" />
          </button>

          <span className="text-sm text-neutral-600 dark:text-neutral-400">
            صفحه {currentPage} از {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] disabled:opacity-30 transition-opacity"
          >
            <ChevronLeft className="w-4 h-4 text-vercel-black dark:text-vercel-white" />
          </button>
        </div>
      )}
    </div>
  );
}
