
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ShoppingBag,
  LogOut,
  LockKeyhole,
  X,
  AlertTriangle,
} from "lucide-react";

export default function Logout() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      navigate("/");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.clear();
    setShowLogoutModal(false);
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-white flex">
      <div className="hidden lg:flex lg:w-1/2 bg-[#111827] text-white flex-col justify-between p-14">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 rounded-xl p-3">
            <ShoppingBag size={25} />
          </div>
          <span className="text-2xl font-bold">Khamba</span>
        </div>

        <div className="max-w-lg">
          <h1 className="text-5xl font-bold leading-tight">
            Run your entire store from one clean dashboard.
          </h1>
          <p className="text-gray-400 mt-6 text-lg leading-8">
            Orders, products, customers, payments and analytics — everything you need, nothing you don't.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              ["$245,450", "Total revenue"],
              ["1,284", "Orders"],
              ["3,214", "Customers"],
            ].map(([value, label]) => (
              <div key={label} className="border border-gray-700 rounded-xl p-4">
                <p className="text-xl font-bold">{value}</p>
                <p className="text-gray-400 text-xs mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 Khamba Inc. All rights reserved.
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl mb-10">
            <ShoppingBag size={25} />
            Khamba
          </div>

          <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
          <p className="text-gray-500 mt-2 mb-8">
            Sign in to your Khamba admin dashboard.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-indigo-600"
                />
                Remember me
              </label>
              <button type="button" className="text-indigo-600 font-medium">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-3 transition"
            >
              Sign in
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{" "}
            <button className="text-indigo-600 font-semibold">
              Create one
            </button>
          </p>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-xs text-gray-400 uppercase tracking-wider">
                Session controls
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 font-semibold text-red-600 transition hover:bg-red-100 hover:border-red-300 active:scale-[0.98]"
          >
            <LogOut size={19} />
            Logout
          </button>

          <p className="text-center text-xs text-gray-400 mt-4">
            <LockKeyhole size={13} className="inline mr-1" />
            Secure session management
          </p>
        </div>
      </div>

      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle size={25} />
              </div>
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Confirm Logout
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to log out of your Khamba account? You will need to sign in again to access your dashboard.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                <LogOut size={17} />
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
