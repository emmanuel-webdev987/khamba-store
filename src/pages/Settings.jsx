import { useState } from "react";
import { Save, Upload, AlertTriangle, Store, Globe, ShoppingCart, Image } from "lucide-react";

export default function Settings() {
  const [form, setForm] = useState({
    storeName: "Khamba Store",
    storeEmail: "support@khamba.com",
    phone: "+234 800 000 0000",
    storeUrl: "https://khamba.com",
    description: "Premium, everyday essentials for a modern lifestyle.",
    currency: "USD",
    timezone: "Africa/Lagos",
    weightUnit: "kg",
    orderPrefix: "#",
    guestCheckout: true,
    requirePhone: false,
    autoFulfill: false,
  });

  const [saved, setSaved] = useState(false);
  const [deactivated, setDeactivated] = useState(false);

  const update = (e) => {
    const { name, value, checked, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setSaved(false);
  };

  const inputClass = "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-gray-700 dark:bg-[#17191f] dark:text-gray-200";
  const labelClass = "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300";

  const Section = ({ icon: Icon, title, children }) => (
    <section className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#121419]">
      <div className="flex items-center gap-2.5 border-b border-gray-100 px-5 py-4 dark:border-gray-800">
        <Icon size={18} className="text-gray-500" />
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );

  const Toggle = ({ name, title, description }) => (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div>
        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{title}</p>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={form[name]}
        onClick={() => {
          setForm((prev) => ({ ...prev, [name]: !prev[name] }));
          setSaved(false);
        }}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${form[name] ? "bg-indigo-600" : "bg-gray-300 dark:bg-gray-700"}`}
      >
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${form[name] ? "left-6" : "left-1"}`} />
      </button>
    </div>
  );

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">Configure your store's general information and preferences.</p>
        </div>
        <button onClick={handleSave} className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
          <Save size={16} />
          {saved ? "Changes saved" : "Save changes"}
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        <Section icon={Store} title="Store information">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Store name</label>
              <input name="storeName" value={form.storeName} onChange={update} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Store email</label>
              <input type="email" name="storeEmail" value={form.storeEmail} onChange={update} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Support phone</label>
              <input name="phone" value={form.phone} onChange={update} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Store URL</label>
              <input name="storeUrl" value={form.storeUrl} onChange={update} className={inputClass} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Store description</label>
              <textarea name="description" value={form.description} onChange={update} rows={3} className={inputClass + " resize-none"} />
            </div>
          </div>
        </Section>

        <Section icon={Globe} title="Regional settings">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Currency</label>
              <select name="currency" value={form.currency} onChange={update} className={inputClass}>
                <option value="USD">USD - US Dollar</option>
                <option value="NGN">NGN - Nigerian Naira</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="EUR">EUR - Euro</option>
                <option value="CAD">CAD - Canadian Dollar</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Timezone</label>
              <select name="timezone" value={form.timezone} onChange={update} className={inputClass}>
                <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
                <option value="Europe/London">Europe/London</option>
                <option value="America/New_York">America/New York</option>
                <option value="America/Toronto">America/Toronto</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Weight unit</label>
              <select name="weightUnit" value={form.weightUnit} onChange={update} className={inputClass}>
                <option value="kg">Kilograms (kg)</option>
                <option value="g">Grams (g)</option>
                <option value="lb">Pounds (lb)</option>
                <option value="oz">Ounces (oz)</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Order number prefix</label>
              <input name="orderPrefix" value={form.orderPrefix} onChange={update} className={inputClass} />
            </div>
          </div>
        </Section>

        <Section icon={ShoppingCart} title="Checkout preferences">
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            <Toggle name="guestCheckout" title="Guest checkout" description="Allow customers to check out without an account" />
            <Toggle name="requirePhone" title="Require phone number" description="Ask for a phone number at checkout" />
            <Toggle name="autoFulfill" title="Auto-fulfill digital orders" description="Skip manual review for digital-only orders" />
          </div>
        </Section>

        <Section icon={Image} title="Store logo">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-bold text-white">
                K
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Khamba Store</p>
                <p className="mt-1 text-xs text-gray-500">Your current store logo</p>
              </div>
            </div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/5">
              <Upload size={16} />
              Change
              <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                if (e.target.files?.[0]) {
                  const reader = new FileReader();
                  reader.onload = () => {
                    setForm((prev) => ({ ...prev, logo: reader.result }));
                  };
                  reader.readAsDataURL(e.target.files[0]);
                }
              }} />
            </label>
          </div>
        </Section>

        <Section icon={AlertTriangle} title="Danger zone">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Deactivate your store</p>
              <p className="mt-1 max-w-xl text-xs leading-5 text-gray-500">Deactivating your store hides it from customers immediately. This can be reversed within 30 days.</p>
            </div>
            <button type="button" onClick={() => setDeactivated(true)} className="shrink-0 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-500/10">
              Deactivate store
            </button>
          </div>
        </Section>

        <div className="flex justify-end">
          <button type="submit" className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
            <Save size={16} />
            {saved ? "Changes saved" : "Save changes"}
          </button>
        </div>
      </form>

      {deactivated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#17191f]">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertTriangle size={22} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Deactivate store?</h3>
            <p className="mt-2 text-sm text-gray-500">This action would hide your store from customers. This demo does not actually deactivate the store.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setDeactivated(false)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300">Cancel</button>
              <button onClick={() => setDeactivated(false)} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}