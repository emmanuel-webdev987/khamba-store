import { useState } from "react";
import {
  ShieldCheck,
  Users,
  Headset,
  Eye,
  Plus,
  X,
  Check,
  Lock,
} from "lucide-react";

const initialRoles = [
  {
    name: "Owner",
    members: 1,
    description: "Full access to everything",
    color: "purple",
    permissions: {
      "View dashboard": true,
      "Manage orders": true,
      "Manage products": true,
      "Manage customers": true,
      "Manage discounts": true,
      "View analytics": true,
      "Manage team": true,
      "Store settings": true,
    },
  },
  {
    name: "Manager",
    members: 2,
    description: "Manage store operations",
    color: "blue",
    permissions: {
      "View dashboard": true,
      "Manage orders": true,
      "Manage products": true,
      "Manage customers": true,
      "Manage discounts": true,
      "View analytics": true,
      "Manage team": false,
      "Store settings": false,
    },
  },
  {
    name: "Support",
    members: 2,
    description: "Customer support access",
    color: "green",
    permissions: {
      "View dashboard": true,
      "Manage orders": true,
      "Manage products": false,
      "Manage customers": true,
      "Manage discounts": false,
      "View analytics": false,
      "Manage team": false,
      "Store settings": false,
    },
  },
  {
    name: "Viewer",
    members: 1,
    description: "Read-only access",
    color: "orange",
    permissions: {
      "View dashboard": true,
      "Manage orders": false,
      "Manage products": false,
      "Manage customers": false,
      "Manage discounts": false,
      "View analytics": true,
      "Manage team": false,
      "Store settings": false,
    },
  },
];

const permissionList = [
  "View dashboard",
  "Manage orders",
  "Manage products",
  "Manage customers",
  "Manage discounts",
  "View analytics",
  "Manage team",
  "Store settings",
];

const roleIcons = {
  Owner: ShieldCheck,
  Manager: Users,
  Support: Headset,
  Viewer: Eye,
};

const roleColors = {
  Owner: "bg-purple-50 text-purple-700",
  Manager: "bg-blue-50 text-blue-700",
  Support: "bg-green-50 text-green-700",
  Viewer: "bg-orange-50 text-orange-700",
};

export default function Roles() {
  const [roles, setRoles] = useState(initialRoles);
  const [showModal, setShowModal] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [baseRole, setBaseRole] = useState("Viewer");

  const togglePermission = (roleName, permission) => {
    if (roleName === "Owner") return;

    setRoles((prev) =>
      prev.map((role) =>
        role.name === roleName
          ? {
              ...role,
              permissions: {
                ...role.permissions,
                [permission]: !role.permissions[permission],
              },
            }
          : role
      )
    );
  };

  const createRole = (e) => {
    e.preventDefault();

    const trimmedName = roleName.trim();

    if (
      !trimmedName ||
      roles.some(
        (role) => role.name.toLowerCase() === trimmedName.toLowerCase()
      )
    ) {
      alert("Enter a unique role name.");
      return;
    }

    const template = roles.find((role) => role.name === baseRole);

    setRoles((prev) => [
      ...prev,
      {
        name: trimmedName,
        members: 0,
        description: `Based on ${baseRole} permissions`,
        color: "gray",
        permissions: { ...template.permissions },
      },
    ]);

    setRoleName("");
    setBaseRole("Viewer");
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-6 sm:px-6 lg:px-8">
      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Roles & Permissions
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Control what each role in your team can see and do.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <Plus size={17} />
          New role
        </button>
      </div>

      {/* ROLE CARDS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {roles.map((role) => {
          const Icon = roleIcons[role.name] || ShieldCheck;
          const colorClass =
            roleColors[role.name] || "bg-gray-100 text-gray-700";

          return (
            <div
              key={role.name}
              className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-gray-300"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-2.5 ${colorClass}`}>
                  <Icon size={20} />
                </div>

                {role.name === "Owner" && (
                  <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700">
                    Default
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-base font-semibold text-gray-900">
                {role.name}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {role.description}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                <Users size={16} className="text-gray-400" />
                <span className="text-sm font-medium text-gray-700">
                  {role.members} {role.members === 1 ? "member" : "members"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* PERMISSION MATRIX */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-5">
          <h2 className="text-base font-semibold text-gray-900">
            Permission matrix
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage access permissions for each team role.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                  Permission
                </th>

                {roles.map((role) => (
                  <th
                    key={role.name}
                    className="px-5 py-4 text-center text-xs font-semibold text-gray-600"
                  >
                    {role.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {permissionList.map((permission) => (
                <tr key={permission} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-gray-700">
                      {permission}
                    </span>
                  </td>

                  {roles.map((role) => {
                    const allowed = role.permissions[permission];

                    return (
                      <td
                        key={role.name}
                        className="px-5 py-4 text-center"
                      >
                        <button
                          type="button"
                          disabled={role.name === "Owner"}
                          onClick={() =>
                            togglePermission(role.name, permission)
                          }
                          aria-label={`${permission}: ${role.name}, ${
                            allowed ? "enabled" : "disabled"
                          }`}
                          className={`mx-auto flex h-6 w-6 items-center justify-center rounded-md border transition ${
                            allowed
                              ? "border-black bg-black text-white"
                              : "border-gray-300 bg-white text-transparent hover:border-gray-500"
                          } ${
                            role.name === "Owner"
                              ? "cursor-not-allowed opacity-70"
                              : "cursor-pointer"
                          }`}
                        >
                          {allowed && <Check size={15} strokeWidth={3} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            {permissionList.length} permissions across {roles.length} roles
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-black text-white">
              <Check size={11} />
            </span>
            Allowed
            <span className="ml-3 h-4 w-4 rounded border border-gray-300 bg-white" />
            Not allowed
          </div>
        </div>
      </div>

      {/* FOOTER */}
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

      {/* NEW ROLE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  New role
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Create a role with customized permissions.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={createRole}>
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Role name
                </label>

                <input
                  type="text"
                  required
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  placeholder="e.g. Marketing"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div className="mb-7">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Base permissions on
                </label>

                <select
                  value={baseRole}
                  onChange={(e) => setBaseRole(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                >
                  {roles.map((role) => (
                    <option key={role.name} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Create role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}