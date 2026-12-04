import { useState } from "react";
import { MessageCircle, Mail, BookOpen, Phone, ChevronDown, Send } from "lucide-react";

const contactOptions = [
  {
    key: "chat",
    title: "Live chat",
    desc: "Avg. reply in 4 minutes",
    button: "Start chat",
    icon: MessageCircle,
    tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
  },
  {
    key: "email",
    title: "Email support",
    desc: "support@khamba.com",
    button: "Send email",
    icon: Mail,
    tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    key: "docs",
    title: "Documentation",
    desc: "Guides & API reference",
    button: "Browse docs",
    icon: BookOpen,
    tint: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300",
  },
  {
    key: "phone",
    title: "Phone support",
    desc: "Mon-Fri, 9am-6pm ET · +1 (555) 010-0199",
    button: null,
    icon: Phone,
    tint: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300",
  },
];

const faqs = [
  {
    q: "How do I add a new product to my store?",
    a: "Go to Products, click Add product, enter the name, category, price, and stock, then save. The product appears in the catalog right away.",
  },
  {
    q: "How long does it take to receive a payout?",
    a: "Payouts are issued weekly on Mondays and usually reach the bank within 2-3 business days.",
  },
  {
    q: "Can I give a customer a custom discount?",
    a: "Yes. Create a one-off code under Coupons and tie it to the customer's email address.",
  },
  {
    q: "How do I add another team member?",
    a: "Go to Team Members, click \"Invite member,\" and the new person receives an email to set a password and role.",
  },
  {
    q: "What happens when a product goes out of stock?",
    a: "It is marked \"Out of stock\" on the storefront until restocked. It is hidden from Low Stock alerts once restocked.",
  },
];

const emptyMessage = { subject: "", message: "" };

export default function Help() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState(emptyMessage);
  const [sent, setSent] = useState(false);

  const card = "rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800";

  function handleContact(key) {
    if (key === "email") {
      window.location.href = "mailto:support@khamba.com";
    }
  }

  function sendMessage() {
    if (!form.subject.trim() || !form.message.trim()) return;
    setSent(true);
    setForm(emptyMessage);
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Help &amp; Support</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Find answers, or reach out to our support team directly.
          </p>
        </div>

        {/* Contact options */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {contactOptions.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.key} className={`flex flex-col p-5 ${card}`}>
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${c.tint}`}>
                  <Icon size={20} />
                </div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{c.title}</h2>
                <p className="mt-1 flex-1 text-sm text-gray-500 dark:text-gray-400">{c.desc}</p>
                {c.button && (
                  <button
                    onClick={() => handleContact(c.key)}
                    className="mt-4 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                  >
                    {c.button}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* FAQ */}
          <div className={card}>
            <div className="border-b border-gray-200 p-4 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Frequently asked questions</h2>
            </div>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {faqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <li key={f.q}>
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left"
                    >
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{f.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="px-4 pb-4 text-sm leading-6 text-gray-600 dark:text-gray-300">{f.a}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact form */}
          <div className={card}>
            <div className="border-b border-gray-200 p-4 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Send us a message</h2>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    setSent(false);
                  }}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setSent(false);
                  }}
                  className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                />
              </div>
              <div className="flex items-center justify-end gap-3">
                {sent && <span className="text-sm text-emerald-600 dark:text-emerald-400">Message sent</span>}
                <button
                  onClick={sendMessage}
                  className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                >
                  <Send size={16} />
                  Send message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-4 py-4 text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 md:px-6">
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