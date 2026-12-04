import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  ChevronDown,
  ShoppingCart,
  ShoppingBag,
  Package,
  Tag,
  Boxes,
  Users,
  Star,
  Percent,
  CreditCard,
  BarChart3,
  Truck,
  RotateCcw,
  Gift,
  Megaphone,
  Mail,
  Ticket,
  UserCog,
  ShieldCheck,
  ScrollText,
  Settings,
  Plug,
  Bell,
  LifeBuoy,
  LogOut,
} from "lucide-react";

const GROUPS = [
  {
    title: "General",
    items: [
      {
        label: "Dashboards",
        icon: LayoutDashboard,
        children: [
          { label: "Dashboard 1", to: "/" },
          { label: "Dashboard 2", to: "/dashboard2" },
          { label: "Dashboard 3", to: "/dashboard3" },
        ],
      },
    ],
  },
  {
    title: "Main",
    items: [
      { label: "Orders", icon: ShoppingCart, to: "/orders", badge: 8 },
      { label: "Products", icon: Package, to: "/products" },
      { label: "Categories", icon: Tag, to: "/categories" },
      { label: "Inventory", icon: Boxes, to: "/inventory" },
      { label: "Customers", icon: Users, to: "/customers" },
      { label: "Reviews", icon: Star, to: "/reviews", badge: 12 },
      { label: "Discounts", icon: Percent, to: "/discounts" },
      { label: "Payments", icon: CreditCard, to: "/payments" },
      { label: "Analytics", icon: BarChart3, to: "/analytics" },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Shipments", icon: Truck, to: "/shipments" },
      { label: "Returns", icon: RotateCcw, to: "/returns" },
      { label: "Abandoned Carts", icon: ShoppingBag, to: "/abandoned-carts" },
      { label: "Gift Cards", icon: Gift, to: "/gift-cards" },
    ],
  },
  {
    title: "Marketing",
    items: [
      { label: "Campaigns", icon: Megaphone, to: "/campaigns" },
      { label: "Coupons", icon: Ticket, to: "/coupons" },
      { label: "Email Marketing", icon: Mail, to: "/email" },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Team Members", icon: UserCog, to: "/team" },
      { label: "Roles & Permissions", icon: ShieldCheck, to: "/roles" },
      { label: "Activity Logs", icon: ScrollText, to: "/activity" },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Settings", icon: Settings, to: "/settings" },
      { label: "Integrations", icon: Plug, to: "/integrations" },
      { label: "Notifications", icon: Bell, to: "/notifications" },
      { label: "Help & Support", icon: LifeBuoy, to: "/help" },
    ],
  },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2 text-[15px] transition-colors ${
    isActive
      ? "bg-white/10 font-semibold text-white"
      : "text-gray-400 hover:bg-white/5 hover:text-white"
  }`;

const rowClass =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[15px] text-gray-400 transition-colors hover:bg-white/5 hover:text-white";

export default function Sidebar() {
  const [dashboardsOpen, setDashboardsOpen] = useState(false);

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-black">
      <div className="border-b border-white/10 px-5 py-5">
        <p className="text-lg font-bold text-white">Khamba Store</p>
        <p className="text-sm text-gray-400">khamba.com</p>
      </div>

      <nav className="hide-scrollbar flex-1 overflow-y-auto px-3 py-4">
        {GROUPS.map((group) => (
          <div key={group.title} className="mb-5">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
              {group.title}
            </p>

            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                if (item.children) {
                  return (
                    <li key={item.label}>
                      <button
                        onClick={() => setDashboardsOpen((open) => !open)}
                        aria-expanded={dashboardsOpen}
                        className={rowClass}
                      >
                        <Icon size={18} />
                        <span className="flex-1">{item.label}</span>
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            dashboardsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {dashboardsOpen && (
                        <ul className="ml-9 mt-1 space-y-1">
                          {item.children.map((child) => (
                            <li key={child.to}>
                              <NavLink
                                to={child.to}
                                end
                                className={linkClass}
                              >
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <NavLink to={item.to} className={linkClass}>
                      <Icon size={18} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          to="/login"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[15px] text-red-400 transition-colors hover:bg-red-400/10"
        >
          <LogOut size={18} />
          Logout
        </Link>
      </div>
    </aside>
  );
}