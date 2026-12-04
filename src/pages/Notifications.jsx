import { useState } from "react";
import { Package, AlertTriangle, Star, Mail, Smartphone, Bell } from "lucide-react";

const initialNotifications = [
  { id: 1, title: "New order #10482", time: "2 minutes ago", icon: Package, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300", unread: true },
  { id: 2, title: "Low stock: Ceramic Mug", time: "1 hour ago", icon: AlertTriangle, tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300", unread: true },
  { id: 3, title: "New 5-star review", time: "Yesterday", icon: Star, tint: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300", unread: true },
];

// "on" is the starting state. The live site doesn't show toggle states, so these are guesses.
const settingGroups = [
  {
    title: "Store activity",
    items: [
      { key: "newOrders", label: "New orders", desc: "Get notified when a new order is placed", on: true },
      { key: "cancellations", label: "Order cancellations", desc: "Get notified when a customer cancels", on: true },
      { key: "lowStock", label: "Low stock alerts", desc: "Get notified when a product falls below its reorder point", on: true },
      { key: "reviews", label: "New reviews", desc: "Get notified when a customer leaves a review", on: true },
      { key: "abandoned", label: "Abandoned carts", desc: "Daily summary of carts left at checkout", on: false },
    ],
  },
  {
    title: "Team & security",
    items: [
      { key: "invites", label: "New team member invites", desc: "Get notified when someone accepts an invite", on: true },
      { key: "failedLogins", label: "Failed login attempts", desc: "Get notified about suspicious sign-in activity", on: true },
      { key: "weekly", label: "Weekly performance summary", desc: "A recap of revenue, orders and traffic every Monday", on: true },
    ],
  },
  {
    title: "Marketing",
    items: [
      { key: "campaignPerf", label: "Campaign performance", desc: "Get notified when a campaign finishes sending", on: true },
      { key: "announcements", label: "Product announcements from Khamba", desc: "Occasional emails about new dashboard features", on: false },
    ],
  },
];

const deliveryItems = [
  { key: "email", label: "Email", desc: "alex@khamba.com", icon: Mail, on: true },
  { key: "push", label: "Push notifications", desc: "In this browser", icon: Bell, on: true },
  { key: "sms", label: "SMS", desc: "Critical alerts only", icon: Smartphone, on: false },
];

function buildInitialSettings() {
  const map = {};
  settingGroups.forEach((g) => g.items.forEach((i) => (map[i.key] = i.on)));
  deliveryItems.forEach((d) => (map[d.key] = d.on));
  return map;
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-black dark:bg-white" : "bg-gray-300 dark:bg-gray-600"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition dark:bg-gray-900 ${
          checked ? "left-5" : "left-0.5"
        }`}
      />
    </button>
  );
}

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [settings, setSettings] = useState(buildInitialSettings);
  const [saved, setSaved] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function toggle(key) {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }

  const card = "rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800";

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">/</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Choose what you want to be notified about, and how.
        </p>
      </div>

      {/* Notifications panel */}
      <div className={card}>
        <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-gray-900 dark:text-white">Recent</h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-black px-2 py-0.5 text-xs font-medium text-white dark:bg-white dark:text-black">
                {unreadCount} new
              </span>
            )}
          </div>
          <button
            onClick={markAllRead}
            className="rounded-lg bg-black px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Mark all read
          </button>
        </div>

        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {notifications.map((n) => {
            const Icon = n.icon;
            return (
              <li key={n.id} className="flex items-center gap-4 p-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${n.tint}`}>
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm ${n.unread ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-600 dark:text-gray-300"}`}>
                    {n.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{n.time}</p>
                </div>
                {n.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-500" />}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Settings */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          {settingGroups.map((group) => (
            <div key={group.title} className={card}>
              <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                <h2 className="font-semibold text-gray-900 dark:text-white">{group.title}</h2>
              </div>
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {group.items.map((item) => (
                  <li key={item.key} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                    </div>
                    <Toggle checked={settings[item.key]} onChange={() => toggle(item.key)} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className={card}>
            <div className="border-b border-gray-200 p-4 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Delivery method</h2>
            </div>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {deliveryItems.map((d) => {
                const Icon = d.icon;
                return (
                  <li key={d.key} className="flex items-center justify-between gap-4 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{d.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{d.desc}</p>
                      </div>
                    </div>
                    <Toggle checked={settings[d.key]} onChange={() => toggle(d.key)} />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center justify-end gap-3">
            {saved && <span className="text-sm text-emerald-600 dark:text-emerald-400">Preferences saved</span>}
            <button
              onClick={() => setSaved(true)}
              className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Save preferences
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 pt-5 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Khamba Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy</a>
            <a href="#terms" className="hover:text-gray-900 dark:hover:text-white">Terms</a>
            <a href="#help" className="hover:text-gray-900 dark:hover:text-white">Help &amp; Support</a>
            <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-700">v1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}