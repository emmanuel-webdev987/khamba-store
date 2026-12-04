import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  X,
  Mail,
  Users,
  MousePointerClick,
  UserMinus,
  CalendarDays,
  Clock,
  FileText,
} from "lucide-react";

const initialEmails = [
  {
    id: 1,
    name: "Fall Collection Launch",
    subject: "New arrivals for the season are here",
    audience: "All subscribers",
    sent: "Sep 26, 2026",
    openRate: "42.1%",
    clickRate: "12.4%",
    status: "Sent",
  },
  {
    id: 2,
    name: "Weekly Digest #38",
    subject: "Your weekly picks from Khamba",
    audience: "Newsletter list",
    sent: "Sep 24, 2026",
    openRate: "38.6%",
    clickRate: "9.8%",
    status: "Sent",
  },
  {
    id: 3,
    name: "Black Friday Preview",
    subject: "Get ready — early access starts soon",
    audience: "VIP segment",
    sent: "Oct 15, 2026",
    openRate: "—",
    clickRate: "—",
    status: "Scheduled",
  },
  {
    id: 4,
    name: "Cart Reminder Series",
    subject: "You left something in your cart",
    audience: "Abandoned carts",
    sent: "Ongoing",
    openRate: "51.2%",
    clickRate: "22.4%",
    status: "Sent",
  },
  {
    id: 5,
    name: "Welcome Series — Email 1",
    subject: "Welcome to Khamba!",
    audience: "New subscribers",
    sent: "Ongoing",
    openRate: "58.9%",
    clickRate: "19.1%",
    status: "Sent",
  },
  {
    id: 6,
    name: "Holiday Gift Guide",
    subject: "5 gift ideas your friends will love",
    audience: "All subscribers",
    sent: "—",
    openRate: "—",
    clickRate: "—",
    status: "Draft",
  },
];

const tabs = ["All", "Sent", "Scheduled", "Draft"];

function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <div className={`rounded-lg p-2 ${iconBg}`}>
          <Icon size={19} className={iconColor} />
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-gray-900">
        {value}
      </h2>

      <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Sent: "bg-green-50 text-green-700",
    Scheduled: "bg-blue-50 text-blue-700",
    Draft: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function EmailManagement() {
  const [emails, setEmails] = useState(initialEmails);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    subject: "",
    audience: "All subscribers",
    schedule: "",
  });

  const sentCount = emails.filter(
    (email) => email.status === "Sent"
  ).length;

  const scheduledCount = emails.filter(
    (email) => email.status === "Scheduled"
  ).length;

  const draftCount = emails.filter(
    (email) => email.status === "Draft"
  ).length;

  const filteredEmails = useMemo(() => {
    return emails.filter((email) => {
      const matchesTab =
        activeTab === "All" || email.status === activeTab;

      const matchesSearch =
        email.name.toLowerCase().includes(search.toLowerCase()) ||
        email.subject.toLowerCase().includes(search.toLowerCase()) ||
        email.audience.toLowerCase().includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [emails, activeTab, search]);

  const exportCSV = () => {
    const headers = [
      "Email",
      "Subject",
      "Audience",
      "Sent",
      "Open rate",
      "Click rate",
      "Status",
    ];

    const rows = emails.map((email) => [
      email.name,
      email.subject,
      email.audience,
      email.sent,
      email.openRate,
      email.clickRate,
      email.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${value}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "email-marketing.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const createEmail = (e) => {
    e.preventDefault();

    const newEmail = {
      id: Date.now(),
      name: form.name,
      subject: form.subject,
      audience: form.audience,
      sent: form.schedule
        ? new Date(form.schedule).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
        : "—",
      openRate: "—",
      clickRate: "—",
      status: form.schedule ? "Scheduled" : "Draft",
    };

    setEmails((prev) => [newEmail, ...prev]);

    setForm({
      name: "",
      subject: "",
      audience: "All subscribers",
      schedule: "",
    });

    setShowModal(false);
    setActiveTab("All");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-6 md:px-8">

      {/* HEADER */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Email Marketing
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Send newsletters, promotions and automated sequences.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            <Plus size={17} />
            New email
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={Users}
          title="Subscribers"
          value="18,240"
          subtitle="+412 this week"
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />

        <StatCard
          icon={Mail}
          title="Avg. open rate"
          value="43.7%"
          subtitle="+1.8%"
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <StatCard
          icon={MousePointerClick}
          title="Avg. click rate"
          value="15.9%"
          subtitle="+0.6%"
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />

        <StatCard
          icon={UserMinus}
          title="Unsubscribe rate"
          value="0.4%"
          subtitle="Within normal range"
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
        />

      </div>

      {/* EMAIL TABLE */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* TABS AND SEARCH */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 px-5 py-4 lg:flex-row lg:items-center">

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? emails.length
                  : emails.filter(
                      (email) => email.status === tab
                    ).length;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    activeTab === tab
                      ? "bg-black text-white"
                      : "bg-white text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search emails..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-gray-400"
            />
          </div>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">

            <thead className="bg-gray-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-gray-400">
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Audience</th>
                <th className="px-5 py-4">Sent</th>
                <th className="px-5 py-4">Open rate</th>
                <th className="px-5 py-4">Click rate</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredEmails.map((email) => (
                <tr
                  key={email.id}
                  className="transition hover:bg-gray-50"
                >

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                        <Mail size={18} className="text-gray-600" />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {email.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {email.subject}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {email.audience}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {email.sent}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {email.openRate}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {email.clickRate}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={email.status} />
                  </td>

                </tr>
              ))}

              {filteredEmails.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-gray-400"
                  >
                    No emails found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-400">
          Showing {filteredEmails.length} of {emails.length} emails
        </div>

      </div>

      {/* PAGE FOOTER */}
      <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-gray-200 pt-5 text-xs text-gray-400 sm:flex-row">
        <p>© 2026 Khamba Inc. All rights reserved.</p>

        <div className="flex gap-5">
          <a href="#" className="hover:text-gray-700">
            Privacy
          </a>

          <a href="#" className="hover:text-gray-700">
            Terms
          </a>

          <a href="#" className="hover:text-gray-700">
            Help & Support
          </a>
        </div>
      </footer>

      {/* NEW EMAIL MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  New email
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Create a new email campaign.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={createEmail} className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Internal name
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Holiday campaign"
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Subject line
                </label>

                <input
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Enter email subject"
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Audience
                </label>

                <select
                  value={form.audience}
                  onChange={(e) =>
                    setForm({ ...form, audience: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-gray-400"
                >
                  <option>All subscribers</option>
                  <option>Newsletter list</option>
                  <option>VIP segment</option>
                  <option>Abandoned carts</option>
                  <option>New subscribers</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Schedule date
                </label>

                <input
                  type="datetime-local"
                  value={form.schedule}
                  onChange={(e) =>
                    setForm({ ...form, schedule: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-gray-200 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForm({ ...form, schedule: "" });
                    document
                      .getElementById("save-email-form")
                      ?.requestSubmit();
                  }}
                  className="flex-1 rounded-lg border border-gray-200 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Save as draft
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-black py-3 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Schedule email
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}