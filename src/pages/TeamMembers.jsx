import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  Mail,
  ShieldCheck,
  Search,
  MoreHorizontal,
  ChevronDown,
  UserPlus,
  X,
  Pencil,
  RefreshCw,
  Trash2,
} from "lucide-react";

const initialMembers = [
  {
    id: 1,
    initials: "AJ",
    name: "Alex Johnson",
    email: "alex@khamba.com",
    role: "Owner",
    status: "Active",
    lastActive: "Just now",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    initials: "PS",
    name: "Priya Sharma",
    email: "priya@khamba.com",
    role: "Manager",
    status: "Active",
    lastActive: "2 hours ago",
    image: "https://randomuser.me/api/portraits/women/56.jpg",
  },
  {
    id: 3,
    initials: "DC",
    name: "Daniel Cho",
    email: "daniel@khamba.com",
    role: "Support",
    status: "Active",
    lastActive: "Yesterday",
    image: "https://randomuser.me/api/portraits/men/40.jpg",
  },
  {
    id: 4,
    initials: "GM",
    name: "Grace Miller",
    email: "grace@khamba.com",
    role: "Support",
    status: "Invited",
    lastActive: "—",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
  },
  {
    id: 5,
    initials: "MB",
    name: "Marcus Bell",
    email: "marcus@khamba.com",
    role: "Manager",
    status: "Active",
    lastActive: "3 days ago",
    image: "https://randomuser.me/api/portraits/men/29.jpg",
  },
  {
    id: 6,
    initials: "HS",
    name: "Hana Sato",
    email: "hana@khamba.com",
    role: "Viewer",
    status: "Suspended",
    lastActive: "2 weeks ago",
    image: "https://randomuser.me/api/portraits/women/71.jpg",
  },
];

export default function TeamMembers() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All roles");
  const [activeMenu, setActiveMenu] = useState(null);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    email: "",
    role: "Support",
  });

  const activeCount = members.filter(
    (member) => member.status === "Active"
  ).length;

  const pendingCount = members.filter(
    (member) => member.status === "Invited"
  ).length;

  const adminCount = members.filter(
    (member) => member.role === "Owner"
  ).length;

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "All roles" || member.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [members, search, roleFilter]);

  const handleInvite = (e) => {
    e.preventDefault();

    if (!inviteForm.email.trim()) return;

    const name = inviteForm.email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

    const newMember = {
      id: Date.now(),
      initials: name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2),
      name,
      email: inviteForm.email,
      role: inviteForm.role,
      status: "Invited",
      lastActive: "—",
      image: "",
    };

    setMembers((prev) => [...prev, newMember]);
    setInviteForm({ email: "", role: "Support" });
    setShowInvite(false);
  };

  const removeMember = (id) => {
    setMembers((prev) => prev.filter((member) => member.id !== id));
    setActiveMenu(null);
  };

  const resendInvite = (id) => {
    alert("Invitation resent successfully.");
    setActiveMenu(null);
  };

  const editRole = (id) => {
    const member = members.find((item) => item.id === id);
    const newRole = prompt(
      `Enter a new role for ${member.name} (Owner, Manager, Support, Viewer):`,
      member.role
    );

    if (
      newRole &&
      ["Owner", "Manager", "Support", "Viewer"].includes(newRole)
    ) {
      setMembers((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, role: newRole } : item
        )
      );
    }

    setActiveMenu(null);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-6 sm:px-6 lg:px-8">
      {/* PAGE HEADER */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Team Members
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage who has access to your admin dashboard.
          </p>
        </div>

        <button
          onClick={() => setShowInvite(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <UserPlus size={17} />
          Invite member
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total members</p>
            <div className="rounded-lg bg-gray-100 p-2">
              <Users size={19} className="text-gray-700" />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">
            {members.length}
          </h2>
          <p className="mt-1 text-xs text-gray-500">Across 4 roles</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Active</p>
            <div className="rounded-lg bg-green-50 p-2">
              <UserCheck size={19} className="text-green-600" />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">
            {activeCount}
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            {members.length
              ? Math.round((activeCount / members.length) * 100)
              : 0}
            % of team
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Pending invites</p>
            <div className="rounded-lg bg-orange-50 p-2">
              <Mail size={19} className="text-orange-500" />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">
            {pendingCount}
          </h2>
          <p className="mt-1 text-xs text-gray-500">Awaiting response</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Admins & owners</p>
            <div className="rounded-lg bg-purple-50 p-2">
              <ShieldCheck size={19} className="text-purple-600" />
            </div>
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900">
            {adminCount}
          </h2>
          <p className="mt-1 text-xs text-gray-500">Full access</p>
        </div>
      </div>

      {/* TEAM TABLE */}
      <div className="overflow-visible rounded-xl border border-gray-200 bg-white">
        {/* SEARCH AND FILTER */}
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-gray-400"
            />
          </div>

          <div className="relative sm:w-44">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 pr-9 text-sm text-gray-700 outline-none focus:border-gray-400"
            >
              <option>All roles</option>
              <option>Owner</option>
              <option>Manager</option>
              <option>Support</option>
              <option>Viewer</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                {["Member", "Role", "Status", "Last active", ""].map(
                  (heading, index) => (
                    <th
                      key={index}
                      className="px-5 py-3.5 text-xs font-medium text-gray-500"
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="transition hover:bg-gray-50">
                  {/* MEMBER */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold text-gray-600">
                          {member.initials}
                        </div>
                      )}

                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {member.name}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* ROLE */}
                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-700">
                      {member.role}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        member.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : member.status === "Invited"
                          ? "bg-orange-50 text-orange-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          member.status === "Active"
                            ? "bg-green-500"
                            : member.status === "Invited"
                            ? "bg-orange-500"
                            : "bg-red-500"
                        }`}
                      />
                      {member.status}
                    </span>
                  </td>

                  {/* LAST ACTIVE */}
                  <td className="px-5 py-4 text-sm text-gray-500">
                    {member.lastActive}
                  </td>

                  {/* ACTIONS */}
                  <td className="relative px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === member.id ? null : member.id
                        )
                      }
                      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {activeMenu === member.id && (
                      <div className="absolute right-8 top-12 z-20 w-44 rounded-lg border border-gray-200 bg-white py-1 text-left shadow-lg">
                        <button
                          onClick={() => editRole(member.id)}
                          className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Pencil size={15} />
                          Edit role
                        </button>

                        <button
                          onClick={() => resendInvite(member.id)}
                          className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <RefreshCw size={15} />
                          Resend invite
                        </button>

                        <div className="my-1 border-t border-gray-100" />

                        <button
                          onClick={() => removeMember(member.id)}
                          className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No team members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="border-t border-gray-200 px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing {filteredMembers.length} of {members.length} members
          </p>
        </div>
      </div>

      {/* PAGE FOOTER */}
      <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-200 py-5 text-xs text-gray-500 sm:flex-row">
        <p>© 2026 Khamba Inc. All rights reserved.</p>

        <div className="flex items-center gap-5">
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

      {/* INVITE MEMBER MODAL */}
      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Invite member
              </h2>

              <button
                onClick={() => setShowInvite(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleInvite}>
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={inviteForm.email}
                  onChange={(e) =>
                    setInviteForm({
                      ...inviteForm,
                      email: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div className="mb-7">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Role
                </label>
                <select
                  value={inviteForm.role}
                  onChange={(e) =>
                    setInviteForm({
                      ...inviteForm,
                      role: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                >
                  <option>Manager</option>
                  <option>Support</option>
                  <option>Viewer</option>
                </select>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowInvite(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Send invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}