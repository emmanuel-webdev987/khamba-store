import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  X,
  Ticket,
  CheckCircle2,
  BadgeCheck,
  AlertCircle,
  Copy,
  CalendarDays,
  UserRound,
} from "lucide-react";

const initialCoupons = [
  {
    code: "CP-9F21XZ",
    customer: "Olivia Martin",
    email: "olivia.martin@mail.com",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    value: "$15.00",
    reason: "Loyalty reward",
    expires: "Nov 30, 2026",
    status: "Active",
  },
  {
    code: "CP-4A88TL",
    customer: "Liam Carter",
    email: "liam.carter@mail.com",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    value: "$10.00",
    reason: "Apology — late delivery",
    expires: "Never",
    status: "Redeemed",
  },
  {
    code: "CP-7K02QM",
    customer: "Sophia Nguyen",
    email: "sophia.nguyen@mail.com",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    value: "20%",
    reason: "Birthday gift",
    expires: "Oct 12, 2026",
    status: "Active",
  },
  {
    code: "CP-1D55RP",
    customer: "Noah Patel",
    email: "noah.patel@mail.com",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    value: "$25.00",
    reason: "Support case #4421",
    expires: "Dec 01, 2026",
    status: "Active",
  },
  {
    code: "CP-6W39VN",
    customer: "Emma Brooks",
    email: "emma.brooks@mail.com",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
    value: "$10.00",
    reason: "Referral bonus",
    expires: "Aug 20, 2026",
    status: "Expired",
  },
  {
    code: "CP-3B71YH",
    customer: "Lucas Rivera",
    email: "lucas.rivera@mail.com",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    value: "15%",
    reason: "Loyalty reward",
    expires: "Never",
    status: "Redeemed",
  },
];

const tabs = ["All", "Active", "Redeemed", "Expired"];

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-green-50 text-green-700",
    Redeemed: "bg-blue-50 text-blue-700",
    Expired: "bg-red-50 text-red-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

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

export default function Coupons() {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    email: "",
    value: "",
    expiry: "",
    reason: "",
  });

  const activeCount = coupons.filter(
    (coupon) => coupon.status === "Active"
  ).length;

  const redeemedCount = coupons.filter(
    (coupon) => coupon.status === "Redeemed"
  ).length;

  const expiredCount = coupons.filter(
    (coupon) => coupon.status === "Expired"
  ).length;

  const filteredCoupons = useMemo(() => {
    return coupons.filter((coupon) => {
      const matchesTab =
        activeTab === "All" || coupon.status === activeTab;

      const matchesSearch =
        coupon.code.toLowerCase().includes(search.toLowerCase()) ||
        coupon.customer.toLowerCase().includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [coupons, activeTab, search]);

  const handleCreateCoupon = (e) => {
    e.preventDefault();

    const newCoupon = {
      code: `CP-${Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase()}`,
      customer: form.email.split("@")[0],
      email: form.email,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      value: form.value,
      reason: form.reason,
      expires: form.expiry || "Never",
      status: "Active",
    };

    setCoupons((prev) => [newCoupon, ...prev]);

    setForm({
      email: "",
      value: "",
      expiry: "",
      reason: "",
    });

    setShowModal(false);
    setActiveTab("All");
  };

  const exportCSV = () => {
    const headers = [
      "Code",
      "Customer",
      "Email",
      "Value",
      "Reason",
      "Expires",
      "Status",
    ];

    const rows = coupons.map((coupon) => [
      coupon.code,
      coupon.customer,
      coupon.email,
      coupon.value,
      coupon.reason,
      coupon.expires,
      coupon.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "coupons.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-6 md:px-8">
      {/* HEADER */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Coupons
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            One-off coupon codes issued to individual customers.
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
            Issue coupon
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Ticket}
          title="Total issued"
          value={coupons.length}
          subtitle="This month"
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />

        <StatCard
          icon={CheckCircle2}
          title="Active"
          value={activeCount}
          subtitle="Not yet used"
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />

        <StatCard
          icon={BadgeCheck}
          title="Redeemed"
          value={redeemedCount}
          subtitle="33% redemption rate"
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <StatCard
          icon={AlertCircle}
          title="Expired"
          value={expiredCount}
          subtitle="Unclaimed"
          iconBg="bg-red-50"
          iconColor="text-red-500"
        />
      </div>

      {/* COUPONS TABLE */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* FILTERS */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 px-5 py-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? coupons.length
                  : coupons.filter(
                      (coupon) => coupon.status === tab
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
              placeholder="Search by code or customer..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-gray-400"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-gray-400">
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Issued to</th>
                <th className="px-5 py-4">Value</th>
                <th className="px-5 py-4">Reason</th>
                <th className="px-5 py-4">Expires</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCoupons.map((coupon) => (
                <tr
                  key={coupon.code}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-800">
                        {coupon.code}
                      </span>

                      <button
                        onClick={() => copyCode(coupon.code)}
                        title="Copy coupon code"
                        className="text-gray-400 hover:text-black"
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={coupon.image}
                        alt={coupon.customer}
                        className="h-10 w-10 rounded-full object-cover"
                      />

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {coupon.customer}
                        </p>

                        <p className="text-xs text-gray-400">
                          {coupon.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {coupon.value}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {coupon.reason}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <CalendarDays
                        size={15}
                        className="text-gray-400"
                      />
                      {coupon.expires}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={coupon.status} />
                  </td>
                </tr>
              ))}

              {filteredCoupons.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-gray-400"
                  >
                    No coupons found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-400">
          Showing {filteredCoupons.length} of {coupons.length} coupons
        </div>
      </div>

      {/* FOOTER */}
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

      {/* ISSUE COUPON MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Issue coupon
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Create a coupon for an individual customer.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Customer email
                </label>

                <div className="relative">
                  <UserRound
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="customer@email.com"
                    className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Value
                </label>

                <input
                  required
                  value={form.value}
                  onChange={(e) =>
                    setForm({ ...form, value: e.target.value })
                  }
                  placeholder="$10.00 or 15%"
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Expiry date
                </label>

                <input
                  type="date"
                  value={form.expiry}
                  onChange={(e) =>
                    setForm({ ...form, expiry: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Reason
                </label>

                <input
                  required
                  value={form.reason}
                  onChange={(e) =>
                    setForm({ ...form, reason: e.target.value })
                  }
                  placeholder="e.g. Loyalty reward"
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
                  type="submit"
                  className="flex-1 rounded-lg bg-black py-3 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Issue coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}