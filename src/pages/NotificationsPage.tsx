import { useCallback, useEffect, useState } from 'react';
import { Bell, CheckCheck, Loader2, RefreshCw } from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../api/client';
import { NotificationItem, NotificationType, PaginatedResponse } from '../types';

const typeStyles: Record<NotificationType, string> = {
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
};

export function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [markingId, setMarkingId] = useState<string | null>(null);

  const fetchNotifications = useCallback(async (targetPage: number) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await apiClient.get<PaginatedResponse<NotificationItem>>('/notifications', {
        params: { page: targetPage, limit: 10 },
      });
      setItems(data.items);
      setTotalPages(data.meta.totalPages);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to load notifications.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications(page);
  }, [page, fetchNotifications]);

  const handleMarkAsRead = async (id: string) => {
    setMarkingId(id);
    try {
      const { data } = await apiClient.patch<NotificationItem>(`/notifications/${id}/read`);
      setItems((prev) => prev.map((item) => (item._id === id ? data : item)));
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to mark notification as read.'));
    } finally {
      setMarkingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500">
            In-app messages fetched through Main Backend from the Notification Microservice.
          </p>
        </div>
        <button
          type="button"
          onClick={() => fetchNotifications(page)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
            Loading notifications...
          </div>
        ) : items.length === 0 ? (
          <div className="py-16 text-center">
            <Bell className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-800">You&apos;re all caught up</p>
            <p className="mt-1 text-xs text-slate-500">
              There are no notifications for your account right now.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {items.map((item) => (
              <li
                key={item._id}
                className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between ${
                  item.isRead ? 'bg-white' : 'bg-indigo-50/30'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${typeStyles[item.type]}`}
                    >
                      {item.type}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                    {!item.isRead && (
                      <span className="inline-block h-2 w-2 rounded-full bg-indigo-600" />
                    )}
                  </div>
                  <p className="text-sm text-slate-600">{item.message}</p>
                  <p className="text-xs text-slate-400">
                    {item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}
                    {item.recipientId === 'all' ? ' · Broadcast' : ''}
                  </p>
                </div>

                <div className="shrink-0">
                  {item.isRead ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                      <CheckCheck className="h-4 w-4" />
                      Read
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={markingId === item._id}
                      onClick={() => handleMarkAsRead(item._id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50 disabled:opacity-60"
                    >
                      {markingId === item._id && <Loader2 className="h-3 w-3 animate-spin" />}
                      Mark as read
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-slate-500">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
