import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut } from 'lucide-react';
import { fetchClientRequests, updateRequestStatus } from '../features/requests/requestsSlice';
import { fetchWaitlist } from '../features/waitlist/waitlistSlice';
import { fetchSettings, updateSettings } from '../features/settings/settingsSlice';
import { logoutAdmin } from '../features/auth/authSlice';

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const [tab, setTab] = useState('requests');

  const { items: requests } = useSelector((state) => state.requests);
  const { entries: waitlist } = useSelector((state) => state.waitlist);
  const settings = useSelector((state) => state.settings);

  const [accepting, setAccepting] = useState(settings.acceptingNewClients);
  const [bannerText, setBannerText] = useState(settings.bannerText);

  useEffect(() => {
    dispatch(fetchClientRequests());
    dispatch(fetchWaitlist());
    dispatch(fetchSettings());
  }, [dispatch]);

  useEffect(() => {
    setAccepting(settings.acceptingNewClients);
    setBannerText(settings.bannerText);
  }, [settings.acceptingNewClients, settings.bannerText]);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    dispatch(updateSettings({ acceptingNewClients: accepting, bannerText }));
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-lg font-bold text-pine-900">Country Roads — Staff Dashboard</h1>
          <button
            onClick={() => dispatch(logoutAdmin())}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Tabs */}
        <div className="mb-6 flex gap-2">
          {['requests', 'waitlist', 'settings'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${
                tab === t ? 'bg-pine-900 text-white' : 'bg-white text-stone-700 border border-stone-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Client Requests Tab */}
        {tab === 'requests' && (
          <div className="space-y-3">
            {requests.length === 0 && <p className="text-sm text-stone-500">No client requests yet.</p>}
            {requests.map((req) => (
              <div key={req._id} className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-bold text-pine-900">{req.clientName} — <span className="text-amber-700">{req.requestType}</span></p>
                  <p className="text-xs text-stone-500">{req.phone} • {req.address} • {req.animalType}</p>
                  <p className="mt-2 text-sm text-stone-700">{req.notes}</p>
                </div>
                <select
                  value={req.status}
                  onChange={(e) => dispatch(updateRequestStatus({ id: req._id, status: e.target.value }))}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* Waitlist Tab */}
        {tab === 'waitlist' && (
          <div className="space-y-3">
            {waitlist.length === 0 && <p className="text-sm text-stone-500">Waitlist is currently empty.</p>}
            {waitlist.map((entry) => (
              <div key={entry._id} className="rounded-xl border border-stone-200 bg-white p-4">
                <p className="font-bold text-pine-900">{entry.fullName} ({entry.city})</p>
                <p className="text-xs text-stone-600">{entry.phone} • {entry.email} • Animals: {entry.animalTypes}</p>
              </div>
            ))}
          </div>
        )}

        {/* Clinic Settings Tab */}
        {tab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="max-w-xl space-y-4 rounded-xl border border-stone-200 bg-white p-6">
            <label className="flex items-center gap-3 text-sm font-semibold text-pine-900">
              <input
                type="checkbox"
                checked={accepting}
                onChange={(e) => setAccepting(e.target.checked)}
                className="h-4 w-4 accent-pine-900"
              />
              Currently Accepting New Clients
            </label>

            <div>
              <label className="block text-xs font-semibold text-stone-600">Top Status Banner Message</label>
              <textarea
                rows={3}
                value={bannerText}
                onChange={(e) => setBannerText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-300 p-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-pine-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-pine-800"
            >
              Save Banner Settings
            </button>
          </form>
        )}
      </main>
    </div>
  );
}