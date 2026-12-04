import { useState } from "react";
import {
  Search,
  Download,
  Plus,
  X,
  Megaphone,
  Users,
  MousePointerClick,
  DollarSign,
  Mail,
  Share2,
  Target,
  MoreHorizontal,
} from "lucide-react";

const initialCampaigns = [
  {
    id: 1,
    name: "Fall Collection Launch",
    channel: "Email",
    reach: 12400,
    clickRate: "24.8%",
    revenue: 8240,
    status: "Active",
  },
  {
    id: 2,
    name: "Retargeting — Cart Abandoners",
    channel: "Ads",
    reach: 6850,
    clickRate: "18.2%",
    revenue: 4190,
    status: "Active",
  },
  {
    id: 3,
    name: "Black Friday Teaser",
    channel: "Social",
    reach: 21300,
    clickRate: "—",
    revenue: null,
    status: "Scheduled",
  },
  {
    id: 4,
    name: "VIP Early Access",
    channel: "Email",
    reach: 2140,
    clickRate: "31.6%",
    revenue: 6720,
    status: "Completed",
  },
  {
    id: 5,
    name: "Summer Sale Recap",
    channel: "Email",
    reach: 9600,
    clickRate: "19.4%",
    revenue: 3050,
    status: "Completed",
  },
  {
    id: 6,
    name: "New Arrivals — Footwear",
    channel: "Social",
    reach: 14200,
    clickRate: "15.1%",
    revenue: 2880,
    status: "Active",
  },
  {
    id: 7,
    name: "Referral Program Push",
    channel: "Email",
    reach: 5300,
    clickRate: "22.7%",
    revenue: 1940,
    status: "Draft",
  },
];

const tabs = [
  "All",
  "Active",
  "Scheduled",
  "Completed",
  "Draft",
];

const statusStyles = {
  Active: "bg-green-50 text-green-700",
  Scheduled: "bg-blue-50 text-blue-700",
  Completed: "bg-gray-100 text-gray-600",
  Draft: "bg-orange-50 text-orange-700",
};

const channelIcons = {
  Email: Mail,
  Ads: Target,
  Social: Share2,
};

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    channel: "Email",
    startDate: "",
  });

  const formatMoney = (amount) =>
    `$${amount.toLocaleString("en-US")}`;

  const totalReach = campaigns.reduce(
    (sum, campaign) => sum + campaign.reach,
    0
  );

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesTab =
      activeTab === "All" || campaign.status === activeTab;

    const matchesSearch = campaign.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesChannel =
      channelFilter === "All" ||
      campaign.channel === channelFilter;

    return matchesTab && matchesSearch && matchesChannel;
  });

  const getCount = (tab) => {
    if (tab === "All") return campaigns.length;

    return campaigns.filter(
      (campaign) => campaign.status === tab
    ).length;
  };

  const exportCSV = () => {
    const headers = [
      "Campaign",
      "Channel",
      "Reach",
      "Click Rate",
      "Revenue",
      "Status",
    ];

    const rows = filteredCampaigns.map((campaign) => [
      campaign.name,
      campaign.channel,
      campaign.reach,
      campaign.clickRate,
      campaign.revenue ?? "—",
      campaign.status,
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
    link.download = "campaigns.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const createCampaign = (e) => {
    e.preventDefault();

    const newCampaign = {
      id: Date.now(),
      name: form.name,
      channel: form.channel,
      reach: 0,
      clickRate: "—",
      revenue: null,
      status: "Scheduled",
    };

    setCampaigns((prev) => [newCampaign, ...prev]);

    setForm({
      name: "",
      channel: "Email",
      startDate: "",
    });

    setActiveTab("All");
    setChannelFilter("All");
    setSearch("");
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Campaigns
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Plan, launch and track marketing campaigns across channels.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            <Plus size={17} />
            New campaign
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Active campaigns"
          value={3}
          subtitle="Running now"
          icon={<Megaphone size={19} />}
          iconBg="bg-purple-50 text-purple-600"
        />

        <StatCard
          title="Total reach"
          value="71,790"
          subtitle="+9.2% vs last month"
          icon={<Users size={19} />}
          iconBg="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Avg. click rate"
          value="21.4%"
          subtitle="+2.1%"
          icon={<MousePointerClick size={19} />}
          iconBg="bg-green-50 text-green-600"
        />

        <StatCard
          title="Revenue attributed"
          value="$27,020"
          subtitle="This quarter"
          icon={<DollarSign size={19} />}
          iconBg="bg-orange-50 text-orange-600"
        />

      </div>

      {/* Campaigns Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Filters */}
        <div className="border-b border-gray-100 p-5">

          <div className="flex flex-col gap-4">

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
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

            {/* Search and Channel Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

              <div className="relative flex-1 sm:max-w-sm">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search campaigns..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-gray-400"
                />
              </div>

              <select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-gray-400 sm:w-44"
              >
                <option value="All">All channels</option>
                <option value="Email">Email</option>
                <option value="Ads">Ads</option>
                <option value="Social">Social</option>
              </select>

            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-gray-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Campaign</th>
                <th className="px-5 py-4">Channel</th>
                <th className="px-5 py-4">Reach</th>
                <th className="px-5 py-4">Click rate</th>
                <th className="px-5 py-4">Revenue</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredCampaigns.map((campaign) => {
                const ChannelIcon =
                  channelIcons[campaign.channel] || Megaphone;

                return (
                  <tr
                    key={campaign.id}
                    className="transition hover:bg-gray-50/70"
                  >

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                          <Megaphone size={17} />
                        </div>

                        <span className="text-sm font-medium text-gray-900">
                          {campaign.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <ChannelIcon size={16} className="text-gray-400" />
                        {campaign.channel}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {campaign.reach.toLocaleString("en-US")}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {campaign.clickRate}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-gray-900">
                      {campaign.revenue !== null
                        ? formatMoney(campaign.revenue)
                        : "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[campaign.status]}`}
                      >
                        {campaign.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                        title="More options"
                      >
                        <MoreHorizontal size={19} />
                      </button>
                    </td>

                  </tr>
                );
              })}

              {filteredCampaigns.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-14 text-center"
                  >
                    <Megaphone
                      size={30}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="text-sm font-medium text-gray-700">
                      No campaigns found
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredCampaigns.length} of {campaigns.length} campaigns
        </div>

      </div>

      {/* New Campaign Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  New campaign
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Create a new marketing campaign.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={createCampaign} className="space-y-5">

              {/* Campaign Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Campaign name
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  placeholder="Enter campaign name"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-gray-400"
                />
              </div>

              {/* Channel */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Channel
                </label>

                <select
                  value={form.channel}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      channel: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-gray-400"
                >
                  <option value="Email">Email</option>
                  <option value="Ads">Ads</option>
                  <option value="Social">Social</option>
                </select>
              </div>

              {/* Start Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Start date
                </label>

                <input
                  type="date"
                  required
                  value={form.startDate}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      startDate: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-gray-400"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  Create campaign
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