import { useMemo, useState } from "react";
import {
  Search,
  Download,
  ShieldAlert,
  Activity,
  Users,
  Monitor,
  X,
  Clock,
  Globe,
} from "lucide-react";

const initialLogs = [
  {
    id: 1,
    actor: "Alex Johnson",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    action: "Updated product — Wireless Headphones",
    category: "Product",
    time: "2 minutes ago",
    ip: "192.168.1.4",
  },
  {
    id: 2,
    actor: "Priya Sharma",
    avatar: "https://randomuser.me/api/portraits/women/56.jpg",
    action: "Approved return — RMA-2198",
    category: "Return",
    time: "1 hour ago",
    ip: "203.0.113.5",
  },
  {
    id: 3,
    actor: "System",
    action: "Failed login attempt — unknown@mail.com",
    category: "Security",
    time: "2 hours ago",
    ip: "198.51.100.2",
  },
  {
    id: 4,
    actor: "Daniel Cho",
    avatar: "https://randomuser.me/api/portraits/men/40.jpg",
    action: "Replied to review — Ceramic Mug Set",
    category: "Review",
    time: "3 hours ago",
    ip: "203.0.113.9",
  },
  {
    id: 5,
    actor: "Alex Johnson",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    action: "Issued gift card — GIFT-5D3W7V",
    category: "Gift card",
    time: "5 hours ago",
    ip: "192.168.1.4",
  },
  {
    id: 6,
    actor: "Marcus Bell",
    avatar: "https://randomuser.me/api/portraits/men/29.jpg",
    action: "Created discount — BLACKFRI25",
    category: "Discount",
    time: "Yesterday",
    ip: "203.0.113.11",
  },
  {
    id: 7,
    actor: "System",
    action: "Failed login attempt — grace@khamba.com",
    category: "Security",
    time: "Yesterday",
    ip: "198.51.100.7",
  },
  {
    id: 8,
    actor: "Priya Sharma",
    avatar: "https://randomuser.me/api/portraits/women/56.jpg",
    action: "Marked order shipped — #10477",
    category: "Order",
    time: "2 days ago",
    ip: "203.0.113.5",
  },
  {
    id: 9,
    actor: "Alex Johnson",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    action: "Invited team member — grace@khamba.com",
    category: "Team",
    time: "3 days ago",
    ip: "192.168.1.4",
  },
  {
    id: 10,
    actor: "Hana Sato",
    avatar: "https://randomuser.me/api/portraits/women/71.jpg",
    action: "Logged in",
    category: "Security",
    time: "2 weeks ago",
    ip: "203.0.113.20",
  },
];

const categoryColors = {
  Product: "bg-blue-50 text-blue-600",
  Return: "bg-purple-50 text-purple-600",
  Security: "bg-red-50 text-red-600",
  Review: "bg-yellow-50 text-yellow-700",
  "Gift card": "bg-pink-50 text-pink-600",
  Discount: "bg-green-50 text-green-600",
  Order: "bg-indigo-50 text-indigo-600",
  Team: "bg-orange-50 text-orange-600",
};

function ActivityLogs() {
  const [logs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedLog, setSelectedLog] = useState(null);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchesSearch =
        log.actor.toLowerCase().includes(search.toLowerCase()) ||
        log.action.toLowerCase().includes(search.toLowerCase()) ||
        log.ip.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || log.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [logs, search, category]);

  const exportCSV = () => {
    const headers = ["Actor", "Action", "Category", "Time", "IP Address"];

    const rows = filteredLogs.map((log) => [
      log.actor,
      log.action,
      log.category,
      log.time,
      log.ip,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "khamba-activity-logs.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f9fb] p-4 md:p-6 lg:p-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Activity Logs
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            A record of admin actions and security events on your store.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
        <StatCard
          title="Events today"
          value="2"
          subtitle="Logged actions"
          icon={<Activity size={20} />}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <StatCard
          title="Failed logins"
          value="2"
          subtitle="Last 7 days"
          icon={<ShieldAlert size={20} />}
          iconBg="bg-red-50"
          iconColor="text-red-600"
        />

        <StatCard
          title="Admin actions"
          value="7"
          subtitle="Last 7 days"
          icon={<Users size={20} />}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />

        <StatCard
          title="Active sessions"
          value="3"
          subtitle="Right now"
          icon={<Monitor size={20} />}
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />
      </div>

      {/* ACTIVITY TABLE */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {/* SEARCH AND FILTER */}
        <div className="p-4 flex flex-col sm:flex-row gap-3 justify-between border-b border-gray-100">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by actor or action..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 outline-none bg-white"
          >
            <option value="All">All categories</option>
            <option value="Product">Product</option>
            <option value="Return">Return</option>
            <option value="Security">Security</option>
            <option value="Review">Review</option>
            <option value="Gift card">Gift card</option>
            <option value="Discount">Discount</option>
            <option value="Order">Order</option>
            <option value="Team">Team</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[850px]">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <th className="px-5 py-4">Actor</th>
                <th className="px-5 py-4">Action</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Time</th>
                <th className="px-5 py-4">IP address</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    className="hover:bg-gray-50 cursor-pointer transition"
                  >
                    {/* ACTOR */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {log.actor === "System" ? (
                          <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                            <ShieldAlert size={19} />
                          </div>
                        ) : (
                          <img
                            src={log.avatar}
                            alt={log.actor}
                            className="w-9 h-9 rounded-full object-cover shrink-0"
                          />
                        )}

                        <span className="text-sm font-medium text-gray-800">
                          {log.actor}
                        </span>
                      </div>
                    </td>

                    {/* ACTION */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-700">
                        {log.action}
                      </span>
                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          categoryColors[log.category] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {log.category}
                      </span>
                    </td>

                    {/* TIME */}
                    <td className="px-5 py-4 text-sm text-gray-500 whitespace-nowrap">
                      {log.time}
                    </td>

                    {/* IP */}
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {log.ip}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No activity logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="px-5 py-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Showing {filteredLogs.length} of {logs.length} events
          </p>
        </div>
      </div>

      {/* ACTIVITY DETAILS MODAL */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setSelectedLog(null)}
        >
          <div
            className="bg-white rounded-xl w-full max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">
                Activity Details
              </h2>

              <button
                onClick={() => setSelectedLog(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="flex items-center gap-3">
                {selectedLog.actor === "System" ? (
                  <div className="w-11 h-11 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                    <ShieldAlert size={22} />
                  </div>
                ) : (
                  <img
                    src={selectedLog.avatar}
                    alt={selectedLog.actor}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                )}

                <div>
                  <p className="font-semibold text-gray-900">
                    {selectedLog.actor}
                  </p>
                  <p className="text-xs text-gray-500">Activity actor</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Action</p>
                <p className="text-sm text-gray-800">
                  {selectedLog.action}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Category</p>
                <span
                  className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                    categoryColors[selectedLog.category]
                  }`}
                >
                  {selectedLog.category}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Time</p>
                  <p className="text-sm text-gray-700">
                    {selectedLog.time}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Globe size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">IP address</p>
                  <p className="text-sm text-gray-700">
                    {selectedLog.ip}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-gray-100">
              <button
                onClick={() => setSelectedLog(null)}
                className="w-full py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE FOOTER */}
      <footer className="mt-8 pt-5 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-xs text-gray-500">
          © 2026 Khamba Inc. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-xs text-gray-500">
          <a href="#" className="hover:text-gray-900">
            Privacy
          </a>
          <a href="#" className="hover:text-gray-900">
            Terms
          </a>
          <a href="#" className="hover:text-gray-900">
            Help & Support
          </a>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{title}</p>

        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg} ${iconColor}`}
        >
          {icon}
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-gray-900">{value}</h2>

      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

export default ActivityLogs;