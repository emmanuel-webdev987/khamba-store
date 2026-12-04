
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  Mail,
  CheckCircle2,
  Clock,
  Send,
} from "lucide-react";

const initialCarts = [
  {
    id: 1,
    initials: "GM",
    customer: "Grace Miller",
    email: "grace.miller@mail.com",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    items: "3 items",
    value: 286.00,
    abandoned: "2 hours ago",
    status: "Not recovered",
  },
  {
    id: 2,
    initials: "DC",
    customer: "Daniel Cho",
    email: "daniel.cho@mail.com",
    image: "https://randomuser.me/api/portraits/men/40.jpg",
    items: "1 item",
    value: 164.00,
    abandoned: "5 hours ago",
    status: "Email sent",
  },
  {
    id: 3,
    initials: "PS",
    customer: "Priya Sharma",
    email: "priya.sharma@mail.com",
    image: "https://randomuser.me/api/portraits/women/56.jpg",
    items: "2 items",
    value: 378.50,
    abandoned: "Yesterday",
    status: "Recovered",
  },
  {
    id: 4,
    initials: "MB",
    customer: "Marcus Bell",
    email: "marcus.bell@mail.com",
    image: "https://randomuser.me/api/portraits/men/29.jpg",
    items: "4 items",
    value: 512.90,
    abandoned: "Yesterday",
    status: "Not recovered",
  },
  {
    id: 5,
    initials: "HS",
    customer: "Hana Sato",
    email: "hana.sato@mail.com",
    image: "https://randomuser.me/api/portraits/women/71.jpg",
    items: "1 item",
    value: 89.90,
    abandoned: "2 days ago",
    status: "Email sent",
  },
  {
    id: 6,
    initials: "TB",
    customer: "Tyler Brooks",
    email: "tyler.brooks@mail.com",
    image: "https://randomuser.me/api/portraits/men/18.jpg",
    items: "2 items",
    value: 248.00,
    abandoned: "2 days ago",
    status: "Recovered",
  },
  {
    id: 7,
    initials: "ZA",
    customer: "Zoe Adams",
    email: "zoe.adams@mail.com",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    items: "1 item",
    value: 59.00,
    abandoned: "3 days ago",
    status: "Not recovered",
  },
];

const formatCurrency = (amount) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const statusStyles = {
  "Not recovered": "bg-red-50 text-red-600",
  "Email sent": "bg-blue-50 text-blue-600",
  Recovered: "bg-green-50 text-green-600",
};

export default function AbandonedCarts() {
  const [carts, setCarts] = useState(initialCarts);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const recoveredCount = carts.filter(
    (cart) => cart.status === "Recovered"
  ).length;

  const sentCount = carts.filter(
    (cart) => cart.status === "Email sent"
  ).length;

  const notRecoveredCount = carts.filter(
    (cart) => cart.status === "Not recovered"
  ).length;

  const tabs = [
    { label: "All", count: carts.length },
    { label: "Not recovered", count: notRecoveredCount },
    { label: "Email sent", count: sentCount },
    { label: "Recovered", count: recoveredCount },
  ];

  const filteredCarts = useMemo(() => {
    return carts.filter((cart) => {
      const matchesTab =
        activeTab === "All" || cart.status === activeTab;

      const query = search.toLowerCase();

      const matchesSearch =
        cart.customer.toLowerCase().includes(query) ||
        cart.email.toLowerCase().includes(query);

      return matchesTab && matchesSearch;
    });
  }, [carts, activeTab, search]);

  const sendReminder = (id) => {
    setCarts((previous) =>
      previous.map((cart) =>
        cart.id === id && cart.status === "Not recovered"
          ? { ...cart, status: "Email sent" }
          : cart
      )
    );
  };

  const exportCSV = () => {
    const headers = [
      "Customer",
      "Email",
      "Items",
      "Cart Value",
      "Abandoned",
      "Status",
    ];

    const rows = filteredCarts.map((cart) => [
      cart.customer,
      cart.email,
      cart.items,
      formatCurrency(cart.value),
      cart.abandoned,
      cart.status,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "khamba-abandoned-carts.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const stats = [
    {
      title: "Abandoned carts",
      value: carts.length,
      subtitle: "Last 7 days",
      icon: ShoppingCart,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Recovery rate",
      value: "28.6%",
      subtitle: "+3.1%",
      icon: TrendingUp,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Potential revenue",
      value: "$1,738.30",
      subtitle: "If all recovered",
      icon: DollarSign,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Recovery emails sent",
      value: sentCount,
      subtitle: "This week",
      icon: Mail,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-gray-900 sm:p-6 lg:p-8">

      {/* Page heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Abandoned Carts
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Win back sales from carts that were never checked out.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p
                className={`mt-3 text-xs ${
                  stat.title === "Recovery rate"
                    ? "font-medium text-green-600"
                    : "text-gray-500"
                }`}
              >
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Abandoned carts table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Tabs */}
        <div className="border-b border-gray-100 px-5 pt-4">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  activeTab === tab.label
                    ? "bg-black text-white"
                    : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                }`}
              >
                {tab.label}

                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    activeTab === tab.label
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="border-b border-gray-100 p-4">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by customer..."
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-gray-400"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-500">
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Cart value</th>
                <th className="px-5 py-4">Abandoned</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCarts.map((cart) => (
                <tr
                  key={cart.id}
                  className="transition hover:bg-gray-50"
                >
                  {/* Customer */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={cart.image}
                        alt={cart.customer}
                        className="h-10 w-10 rounded-full object-cover"
                      />

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {cart.customer}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {cart.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Items */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {cart.items}
                  </td>

                  {/* Cart value */}
                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(cart.value)}
                  </td>

                  {/* Abandoned */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={15} className="text-gray-400" />
                      {cart.abandoned}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[cart.status]}`}
                    >
                      {cart.status === "Recovered" && (
                        <CheckCircle2 size={13} />
                      )}

                      {cart.status === "Email sent" && (
                        <Mail size={13} />
                      )}

                      {cart.status === "Not recovered" && (
                        <Clock size={13} />
                      )}

                      {cart.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4 text-right">
                    {cart.status === "Not recovered" ? (
                      <button
                        onClick={() => sendReminder(cart.id)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
                      >
                        <Send size={13} />
                        Send reminder
                      </button>
                    ) : cart.status === "Email sent" ? (
                      <button
                        disabled
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs font-medium text-gray-400"
                      >
                        <Mail size={13} />
                        Email sent
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-green-600">
                        <CheckCircle2 size={14} />
                        Order placed
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredCarts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No abandoned carts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing {filteredCarts.length} of {carts.length} carts
          </p>

          <p className="text-xs text-gray-400">
            Updated just now
          </p>
        </div>
      </div>
    </div>
  );
}
