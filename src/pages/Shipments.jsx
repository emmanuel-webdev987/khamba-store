
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Truck,
  PackageCheck,
  AlertTriangle,
  Clock3,
  ChevronDown,
  X,
  MapPin,
  CheckCircle2,
  Circle,
  Package,
} from "lucide-react";

const shipments = [
  {
    tracking: "1Z8X2A93",
    order: "#10480",
    initials: "SN",
    customer: "Sophia Nguyen",
    email: "sophia.nguyen@mail.com",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    carrier: "UPS",
    destination: "Toronto, CA",
    status: "In transit",
    eta: "Sep 30, 2026",
    orderDate: "Sep 24, 2026",
    pickupDate: "Sep 25, 2026",
    transitDate: "Sep 26, 2026",
    product: "Running Sneakers",
  },
  {
    tracking: "7749KJ01",
    order: "#10477",
    initials: "LR",
    customer: "Lucas Rivera",
    email: "lucas.rivera@mail.com",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    carrier: "FedEx",
    destination: "New York, US",
    status: "Delivered",
    eta: "Sep 26, 2026",
    orderDate: "Sep 24, 2026",
    pickupDate: "Sep 25, 2026",
    transitDate: "Sep 26, 2026",
    product: "Desk Lamp Pro",
  },
  {
    tracking: "DHL55201",
    order: "#10474",
    initials: "MR",
    customer: "Mia Rossi",
    email: "mia.rossi@mail.com",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    carrier: "DHL",
    destination: "Berlin, DE",
    status: "Delayed",
    eta: "Oct 3, 2026",
    orderDate: "Sep 24, 2026",
    pickupDate: "Sep 25, 2026",
    transitDate: "Not updated",
    product: "Desk Lamp Pro",
  },
  {
    tracking: "USPS9C41",
    order: "#10475",
    initials: "EK",
    customer: "Ethan Kim",
    email: "ethan.kim@mail.com",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    carrier: "USPS",
    destination: "London, UK",
    status: "Delivered",
    eta: "Sep 25, 2026",
    orderDate: "Sep 24, 2026",
    pickupDate: "Sep 25, 2026",
    transitDate: "Sep 25, 2026",
    product: "Canvas Tote",
  },
  {
    tracking: "1Z8X2B14",
    order: "#10473",
    initials: "JW",
    customer: "James Walker",
    email: "james.walker@mail.com",
    image: "https://randomuser.me/api/portraits/men/61.jpg",
    carrier: "UPS",
    destination: "Toronto, CA",
    status: "Preparing",
    eta: "Oct 1, 2026",
    orderDate: "Sep 24, 2026",
    pickupDate: "Not picked up",
    transitDate: "Not started",
    product: "Yoga Mat Plus",
  },
  {
    tracking: "7749KJ88",
    order: "#10476",
    initials: "AT",
    customer: "Ava Thompson",
    email: "ava.thompson@mail.com",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    carrier: "FedEx",
    destination: "Austin, US",
    status: "In transit",
    eta: "Sep 29, 2026",
    orderDate: "Sep 24, 2026",
    pickupDate: "Sep 25, 2026",
    transitDate: "Sep 26, 2026",
    product: "Yoga Mat Plus",
  },
];

const statusStyles = {
  "In transit": "bg-blue-50 text-blue-700",
  Delivered: "bg-green-50 text-green-700",
  Delayed: "bg-red-50 text-red-600",
  Preparing: "bg-amber-50 text-amber-700",
};

const tabs = [
  { label: "All", count: 6 },
  { label: "Preparing", count: 1 },
  { label: "In transit", count: 2 },
  { label: "Delivered", count: 2 },
  { label: "Delayed", count: 1 },
];

const stats = [
  {
    title: "In transit",
    value: "2",
    subtitle: "On the way",
    icon: Truck,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Delivered today",
    value: "18",
    subtitle: "+4 vs yesterday",
    icon: PackageCheck,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "Delayed",
    value: "1",
    subtitle: "Needs attention",
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
  },
  {
    title: "Avg. delivery time",
    value: "3.2 days",
    subtitle: "0.4 days faster",
    icon: Clock3,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

export default function Shipments() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [carrier, setCarrier] = useState("All carriers");
  const [selectedShipment, setSelectedShipment] = useState(null);

  const filteredShipments = useMemo(() => {
    return shipments.filter((shipment) => {
      const query = search.toLowerCase();

      const matchesSearch =
        shipment.tracking.toLowerCase().includes(query) ||
        shipment.order.toLowerCase().includes(query) ||
        shipment.customer.toLowerCase().includes(query);

      const matchesTab =
        activeTab === "All" || shipment.status === activeTab;

      const matchesCarrier =
        carrier === "All carriers" || shipment.carrier === carrier;

      return matchesSearch && matchesTab && matchesCarrier;
    });
  }, [search, activeTab, carrier]);

  const exportCSV = () => {
    const headers = [
      "Tracking",
      "Order",
      "Customer",
      "Carrier",
      "Destination",
      "Status",
      "ETA",
    ];

    const rows = filteredShipments.map((s) => [
      s.tracking,
      s.order,
      s.customer,
      s.carrier,
      s.destination,
      s.status,
      s.eta,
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
    link.download = "khamba-shipments.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const timeline = (shipment) => [
    {
      label: "Order placed",
      date: shipment.orderDate,
      done: true,
    },
    {
      label: "Picked up",
      date: shipment.pickupDate,
      done: shipment.status !== "Preparing",
    },
    {
      label: "In transit",
      date: shipment.transitDate,
      done:
        shipment.status === "In transit" ||
        shipment.status === "Delivered",
    },
    {
      label: "Out for delivery",
      date:
        shipment.status === "Delivered"
          ? shipment.eta
          : "Not yet completed",
      done: shipment.status === "Delivered",
    },
    {
      label: "Delivered",
      date:
        shipment.status === "Delivered"
          ? shipment.eta
          : "Awaiting delivery",
      done: shipment.status === "Delivered",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-gray-900 sm:p-6 lg:p-8">

      {/* Page heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Shipments
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Track every package from pickup to doorstep.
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
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-500">
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Shipment list */}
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

        {/* Search and carrier filter */}
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by tracking number, order or customer..."
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-gray-400"
            />
          </div>

          <div className="relative">
            <select
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-3 pr-9 text-sm text-gray-600 outline-none focus:border-gray-400 sm:w-auto"
            >
              <option>All carriers</option>
              <option>UPS</option>
              <option>FedEx</option>
              <option>DHL</option>
              <option>USPS</option>
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-500">
                <th className="px-5 py-4">Tracking</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Carrier</th>
                <th className="px-5 py-4">Destination</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">ETA</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredShipments.map((shipment) => (
                <tr
                  key={shipment.tracking}
                  onClick={() => setSelectedShipment(shipment)}
                  className="cursor-pointer transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {shipment.tracking}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {shipment.order}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={shipment.image}
                        alt={shipment.customer}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {shipment.customer}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {shipment.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {shipment.carrier}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={15} className="text-gray-400" />
                      {shipment.destination}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[shipment.status]}`}
                    >
                      {shipment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {shipment.eta}
                  </td>
                </tr>
              ))}

              {filteredShipments.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No shipments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing {filteredShipments.length} of 6 shipments
          </p>
        </div>
      </div>

      {/* Shipment details panel */}
      {selectedShipment && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/30"
          onClick={() => setSelectedShipment(null)}
        >
          <div
            className="h-full w-full max-w-md overflow-y-auto bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-lg font-bold">
                  {selectedShipment.tracking}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Order {selectedShipment.order}
                </p>
              </div>

              <button
                onClick={() => setSelectedShipment(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-7 p-6">
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[selectedShipment.status]}`}
                >
                  {selectedShipment.status}
                </span>
                <p className="text-sm text-gray-500">
                  ETA: {selectedShipment.eta}
                </p>
              </div>

              <div>
                <h3 className="mb-4 text-sm font-semibold text-gray-900">
                  Shipment details
                </h3>

                <div className="space-y-4 rounded-xl border border-gray-100 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Carrier</span>
                    <span className="font-medium">{selectedShipment.carrier}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Destination</span>
                    <span className="font-medium">{selectedShipment.destination}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Tracking number</span>
                    <span className="font-medium">{selectedShipment.tracking}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Product</span>
                    <span className="font-medium">{selectedShipment.product}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-sm font-semibold text-gray-900">
                  Customer
                </h3>

                <div className="flex items-center gap-3">
                  <img
                    src={selectedShipment.image}
                    alt={selectedShipment.customer}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      {selectedShipment.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {selectedShipment.email}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-sm font-semibold text-gray-900">
                  Tracking history
                </h3>

                <div className="space-y-0">
                  {timeline(selectedShipment).map((step, index) => (
                    <div key={step.label} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        {step.done ? (
                          <CheckCircle2
                            size={19}
                            className="shrink-0 text-green-600"
                          />
                        ) : (
                          <Circle
                            size={19}
                            className="shrink-0 text-gray-300"
                          />
                        )}
                        {index !== 4 && (
                          <div className="my-1 min-h-8 w-px flex-1 bg-gray-200" />
                        )}
                      </div>

                      <div className="pb-5">
                        <p
                          className={`text-sm font-medium ${
                            step.done ? "text-gray-900" : "text-gray-400"
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {step.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Package size={17} />
                  Shipment information
                </div>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  This is demonstration tracking information for your Khamba
                  store dashboard. Live carrier tracking is not connected.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
