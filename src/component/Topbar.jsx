import { useEffect, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  Bell,
  Moon,
  Sun,
  Globe,
  Store,
  Settings,
  CreditCard,
  UserCircle,
  LogOut,
} from "lucide-react";

const SEARCH_SCOPES = ["Products", "Orders", "Customers", "Pages"];
const STORES = ["Khamba Store", "Khamba Outlet"];
const LANGUAGES = ["English", "Español", "Français"];
const INITIAL_NOTIFICATIONS = [
  { text: "New order #10482", time: "2 minutes ago" },
  { text: "Low stock: Ceramic Mug", time: "1 hour ago" },
  { text: "New 5-star review", time: "Yesterday" },
];

const itemClass =
  "flex w-full items-center gap-3 px-4 py-2.5 text-left text-[15px] text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5";

function Dropdown({ isOpen, onToggle, trigger, children, align = "right" }) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex h-11 items-center gap-2 rounded-xl px-3 text-[15px] font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5"
      >
        {trigger}
      </button>
      {isOpen && (
        <div
          className={`absolute ${align === "right" ? "right-0" : "left-0"} z-30 mt-2 min-w-[200px] overflow-hidden rounded-2xl border border-gray-200 bg-white py-1 shadow-lg dark:border-white/10 dark:bg-[#16171c]`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function Topbar({ darkMode, onToggleTheme }) {
  const [scope, setScope] = useState(SEARCH_SCOPES[0]);
  const [store, setStore] = useState(STORES[0]);
  const [lang, setLang] = useState(LANGUAGES[0]);
  const [notes, setNotes] = useState(INITIAL_NOTIFICATIONS);
  const [openMenu, setOpenMenu] = useState(null);
  const headerRef = useRef(null);

  // Close any open dropdown when clicking outside the top bar
  useEffect(() => {
    const handleClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggle = (name) => setOpenMenu((current) => (current === name ? null : name));
  const pick = (setter, value) => {
    setter(value);
    setOpenMenu(null);
  };

  return (
    <header
      ref={headerRef}
      className="flex h-20 shrink-0 items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 dark:border-white/10 dark:bg-[#0f1014]"
    >
      {/* Search with scope */}
      <div className="flex h-12 w-full max-w-xl items-center rounded-2xl border border-gray-200 bg-gray-50 pl-2 dark:border-white/10 dark:bg-white/5">
        <span className="px-2 text-sm text-gray-500 dark:text-gray-400">Search in</span>
        <Dropdown
          isOpen={openMenu === "scope"}
          onToggle={() => toggle("scope")}
          align="left"
          trigger={
            <>
              {scope}
              <ChevronDown size={16} />
            </>
          }
        >
          {SEARCH_SCOPES.map((s) => (
            <button key={s} className={itemClass} onClick={() => pick(setScope, s)}>
              {s}
            </button>
          ))}
        </Dropdown>
        <div className="mx-2 h-6 w-px bg-gray-200 dark:bg-white/10" />
        <Search size={18} className="text-gray-400" />
        <input
          placeholder={`Search ${scope.toLowerCase()}...`}
          className="h-full flex-1 bg-transparent px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none dark:text-white"
        />
      </div>

      <div className="flex items-center gap-2">
        {/* Store switcher */}
        <Dropdown
          isOpen={openMenu === "store"}
          onToggle={() => toggle("store")}
          trigger={
            <>
              <Store size={18} />
              {store}
              <ChevronDown size={16} />
            </>
          }
        >
          {STORES.map((s) => (
            <button key={s} className={itemClass} onClick={() => pick(setStore, s)}>
              {s}
            </button>
          ))}
          <div className="my-1 border-t border-gray-100 dark:border-white/10" />
          <button className={`${itemClass} text-indigo-600 dark:text-indigo-400`}>+ Add new store</button>
        </Dropdown>

        {/* Language */}
        <Dropdown
          isOpen={openMenu === "lang"}
          onToggle={() => toggle("lang")}
          trigger={
            <>
              <Globe size={18} />
              {lang}
            </>
          }
        >
          {LANGUAGES.map((l) => (
            <button key={l} className={itemClass} onClick={() => pick(setLang, l)}>
              {l}
            </button>
          ))}
        </Dropdown>

        {/* Dark mode toggle */}
        <button
          onClick={onToggleTheme}
          aria-label="Toggle dark mode"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <Dropdown
          isOpen={openMenu === "notes"}
          onToggle={() => toggle("notes")}
          trigger={
            <span className="relative">
              <Bell size={20} />
              {notes.length > 0 && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
              )}
            </span>
          }
        >
          <div className="flex items-center justify-between px-4 py-2.5">
            <p className="font-semibold text-gray-900 dark:text-white">Notifications</p>
            <button
              onClick={() => setNotes([])}
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400"
            >
              Mark all read
            </button>
          </div>
          {notes.length === 0 && (
            <p className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">No new notifications</p>
          )}
          {notes.map((n) => (
            <div key={n.text} className="px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
              <p className="text-[15px] text-gray-900 dark:text-white">{n.text}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{n.time}</p>
            </div>
          ))}
        </Dropdown>

        {/* User menu */}
        <Dropdown
          isOpen={openMenu === "user"}
          onToggle={() => toggle("user")}
          trigger={
            <>
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg?v=2"
                alt=""
                className="h-9 w-9 rounded-full bg-gray-200 object-cover"
              />
              <span className="text-left leading-tight">
                <span className="block text-[15px] font-semibold text-gray-900 dark:text-white">Alex Johnson</span>
                <span className="block text-xs text-gray-500 dark:text-gray-400">alex@khamba.com</span>
              </span>
              <ChevronDown size={16} />
            </>
          }
        >
          <button className={itemClass}>
            <UserCircle size={18} />
            Profile
          </button>
          <button className={itemClass}>
            <Settings size={18} />
            Account settings
          </button>
          <button className={itemClass}>
            <CreditCard size={18} />
            Billing
          </button>
          <div className="my-1 border-t border-gray-100 dark:border-white/10" />
          <button className={`${itemClass} text-red-600 dark:text-red-400`}>
            <LogOut size={18} />
            Logout
          </button>
        </Dropdown>
      </div>
    </header>
  );
}