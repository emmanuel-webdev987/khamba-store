import { useState } from "react";
import { Check, Plug, Unplug, CreditCard, Mail, BarChart3, MessageSquare, Zap, ShoppingBag } from "lucide-react";
const initialIntegrations = [
  { name: "Stripe", description: "Accept card payments and manage payouts", icon: CreditCard, color: "bg-purple-100 text-purple-600", connected: true },
  { name: "PayPal", description: "Let customers pay with PayPal balance", icon: ShoppingBag, color: "bg-blue-100 text-blue-600", connected: true },
  { name: "Mailchimp", description: "Sync customers to email marketing lists", icon: Mail, color: "bg-yellow-100 text-yellow-700", connected: true },
  { name: "Google Analytics", description: "Track storefront traffic and conversions", icon: BarChart3, color: "bg-orange-100 text-orange-600", connected: true },
  { name: "Slack", description: "Get order and inventory alerts in Slack", icon: MessageSquare, color: "bg-pink-100 text-pink-600", connected: false },
  { name: "Zapier", description: "Connect Khamba to 5,000+ other apps", icon: Zap, color: "bg-orange-100 text-orange-600", connected: false },
  { name: "Klaviyo", description: "Advanced email & SMS automation", icon: Mail, color: "bg-green-100 text-green-600", connected: false },
 { name: "Meta Pixel", description: "Track ad conversions on Facebook & Instagram", icon: BarChart3, color: "bg-blue-100 text-blue-600", connected: false },
];

export default function Integrations() {
  const [integrations, setIntegrations] = useState(initialIntegrations);

  const connectedCount = integrations.filter((item) => item.connected).length;

  const toggleConnection = (name) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.name === name ? { ...item, connected: !item.connected } : item
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Integrations</h1>
        <p className="mt-1 text-sm text-gray-500">Connect the tools you already use to run your store.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#121419]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <Plug size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Available</p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">8</h2>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">Integrations listed</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#121419]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400">
              <Check size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Connected</p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{connectedCount}</h2>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">Active now</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {integrations.map((integration) => {
          const Icon = integration.icon;

          return (
            <div key={integration.name} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition hover:border-gray-300 dark:border-gray-800 dark:bg-[#121419] dark:hover:border-gray-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${integration.color}`}>
                    <Icon size={23} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{integration.name}</h3>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${integration.connected ? "bg-green-500" : "bg-gray-400"}`}></span>
                      <span className={`text-xs ${integration.connected ? "text-green-600 dark:text-green-400" : "text-gray-500"}`}>
                        {integration.connected ? "Connected" : "Not connected"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="my-5 text-sm leading-5 text-gray-500">{integration.description}</p>

              <div>
                {integration.connected ? (
                  <button onClick={() => toggleConnection(integration.name)} className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-red-900 dark:hover:bg-red-500/10 dark:hover:text-red-400">
                    Disconnect
                  </button>
                ) : (
                  <button onClick={() => toggleConnection(integration.name)} className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700">
                    Connect
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <footer className="border-t border-gray-200 pt-5 text-center text-xs text-gray-500 dark:border-gray-800">
        © 2026 Khamba Inc. All rights reserved.
        <div className="mt-2 flex justify-center gap-4">
          <button className="hover:text-indigo-600">Privacy</button>
          <button className="hover:text-indigo-600">Terms</button>
          <button className="hover:text-indigo-600">Help & Support</button>
        </div>
      </footer>
    </div>
  );
}