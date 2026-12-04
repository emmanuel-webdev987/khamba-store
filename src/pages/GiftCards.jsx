import { useState } from "react";
import {
  Gift,
  Wallet,
  CircleDollarSign,
  Clock,
  Search,
  Download,
  Plus,
  X,
} from "lucide-react";

const initialGiftCards = [
  {
    code: "GIFT-4K2P9X",
    value: 100,
    balance: 100,
    customer: "Grace Miller",
    expiry: "Never",
    status: "Not redeemed",
  },
  {
    code: "GIFT-7N1B3Q",
    value: 50,
    balance: 18.4,
    customer: "Daniel Cho",
    expiry: "Dec 31, 2026",
    status: "Partially used",
  },
  {
    code: "GIFT-9A5T2R",
    value: 200,
    balance: 0,
    customer: "Priya Sharma",
    expiry: "Never",
    status: "Fully redeemed",
  },
  {
    code: "GIFT-2M8K1L",
    value: 25,
    balance: 25,
    customer: "Marcus Bell",
    expiry: "Oct 15, 2026",
    status: "Not redeemed",
  },
  {
    code: "GIFT-5D3W7V",
    value: 75,
    balance: 0,
    customer: "Hana Sato",
    expiry: "Never",
    status: "Fully redeemed",
  },
  {
    code: "GIFT-8X4Y2Z",
    value: 150,
    balance: 92.5,
    customer: "Tyler Brooks",
    expiry: "Never",
    status: "Partially used",
  },
  {
    code: "GIFT-1C6E9F",
    value: 30,
    balance: 30,
    customer: "Zoe Adams",
    expiry: "Sep 01, 2026",
    status: "Expired",
  },
];

const tabs = [
  "All",
  "Not redeemed",
  "Partially used",
  "Fully redeemed",
  "Expired",
];

export default function GiftCards() {
  const [giftCards, setGiftCards] = useState(initialGiftCards);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    value: "50",
    expiry: "",
    email: "",
  });

  const formatMoney = (amount) =>
    `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const activeCards = giftCards.filter(
    (card) =>
      card.status === "Not redeemed" ||
      card.status === "Partially used"
  ).length;

  const totalValue = giftCards.reduce(
    (sum, card) => sum + card.value,
    0
  );

  const outstandingBalance = giftCards.reduce(
    (sum, card) => sum + card.balance,
    0
  );

  const expiredCards = giftCards.filter(
    (card) => card.status === "Expired"
  );

  const expiredValue = expiredCards.reduce(
    (sum, card) => sum + card.value,
    0
  );

  const filteredCards = giftCards.filter((card) => {
    const matchesTab =
      activeTab === "All" || card.status === activeTab;

    const matchesSearch =
      card.code.toLowerCase().includes(search.toLowerCase()) ||
      card.customer.toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const getCount = (tab) => {
    if (tab === "All") return giftCards.length;

    return giftCards.filter(
      (card) => card.status === tab
    ).length;
  };

  const statusStyles = {
    "Not redeemed": "bg-blue-50 text-blue-700",
    "Partially used": "bg-orange-50 text-orange-700",
    "Fully redeemed": "bg-green-50 text-green-700",
    Expired: "bg-red-50 text-red-600",
  };

  const exportCSV = () => {
    const headers = [
      "Code",
      "Initial Value",
      "Balance",
      "Issued To",
      "Expires",
      "Status",
    ];

    const rows = filteredCards.map((card) => [
      card.code,
      card.value,
      card.balance,
      card.customer,
      card.expiry,
      card.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((item) => `"${item}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "gift-cards.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const issueGiftCard = (e) => {
    e.preventDefault();

    const value = Number(form.value);

    const code = `GIFT-${Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase()}`;

    const expiryDate = form.expiry
      ? new Date(form.expiry).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        })
      : "Never";

    const newCard = {
      code,
      value,
      balance: value,
      customer: form.email,
      expiry: expiryDate,
      status: "Not redeemed",
    };

    setGiftCards((prev) => [newCard, ...prev]);

    setForm({
      value: "50",
      expiry: "",
      email: "",
    });

    setShowModal(false);
    setActiveTab("All");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Gift Cards
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Issue, track and redeem store gift cards.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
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
            Issue gift card
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Active gift cards"
          value={activeCards}
          subtitle="With remaining balance"
          icon={<Gift size={19} />}
          iconBg="bg-purple-50 text-purple-600"
        />

        <StatCard
          title="Total value issued"
          value={formatMoney(totalValue)}
          subtitle="All time"
          icon={<Wallet size={19} />}
          iconBg="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Outstanding balance"
          value={formatMoney(outstandingBalance)}
          subtitle="Still redeemable"
          icon={<CircleDollarSign size={19} />}
          iconBg="bg-green-50 text-green-600"
        />

        <StatCard
          title="Expired"
          value={expiredCards.length}
          subtitle={`${formatMoney(expiredValue)} unclaimed`}
          icon={<Clock size={19} />}
          iconBg="bg-orange-50 text-orange-600"
        />

      </div>

      {/* Gift Cards Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Filters and Search */}
        <div className="border-b border-gray-100 p-5">

          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">

            <div className="flex gap-2 overflow-x-auto pb-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    activeTab === tab
                      ? "bg-black text-white"
                      : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                  }`}
                >
                  {tab}

                  <span
                    className={`rounded-md px-1.5 py-0.5 text-xs ${
                      activeTab === tab
                        ? "bg-white/20 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {getCount(tab)}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full xl:w-64">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search by code or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-gray-400"
              />
            </div>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-gray-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Initial value</th>
                <th className="px-5 py-4">Balance</th>
                <th className="px-5 py-4">Issued to</th>
                <th className="px-5 py-4">Expires</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCards.map((card) => (
                <tr
                  key={card.code}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-gray-900">
                      {card.code}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-900">
                    {formatMoney(card.value)}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-900">
                    {formatMoney(card.balance)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {card.customer}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {card.expiry}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[card.status]
                      }`}
                    >
                      {card.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredCards.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No gift cards found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredCards.length} of {giftCards.length} gift cards
        </div>

      </div>

      {/* Issue Gift Card Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Issue gift card
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={issueGiftCard} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Value
                </label>

                <input
                  type="number"
                  min="1"
                  required
                  value={form.value}
                  onChange={(e) =>
                    setForm({ ...form, value: e.target.value })
                  }
                  placeholder="Enter gift card value"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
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
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                />

                <p className="mt-1.5 text-xs text-gray-400">
                  Leave empty if the gift card never expires.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Recipient email
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="customer@example.com"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Issue card
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

function StatCard({ title, value, subtitle, icon, iconBg }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div className={`rounded-lg p-2.5 ${iconBg}`}>
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-gray-900">
        {value}
      </h3>

      <p className="mt-1 text-xs text-gray-500">
        {subtitle}
      </p>

    </div>
  );
}