import { FormSelect } from "@/components";
import { Globe } from "lucide-react";
import React from "react";

export default function PreferencesTab({
  initialValues,
  setInitialValues,
}: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setInitialValues((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const currencyOptions = [
    { label: "US Dollar (USD)", value: "USD" },
    { label: "Euro (EUR)", value: "EUR" },
    { label: "British Pound (GBP)", value: "GBP" },
    { label: "Pakistani Rupee (PKR)", value: "PKR" },
    { label: "Indian Rupee (INR)", value: "INR" },
    { label: "Canadian Dollar (CAD)", value: "CAD" },
    { label: "Australian Dollar (AUD)", value: "AUD" },
    { label: "UAE Dirham (AED)", value: "AED" },
    { label: "Saudi Riyal (SAR)", value: "SAR" },
    { label: "Chinese Yuan (CNY)", value: "CNY" },
    { label: "Japanese Yen (JPY)", value: "JPY" },
    { label: "Swiss Franc (CHF)", value: "CHF" },
    { label: "Singapore Dollar (SGD)", value: "SGD" },
    { label: "New Zealand Dollar (NZD)", value: "NZD" },
    { label: "Malaysian Ringgit (MYR)", value: "MYR" },
    { label: "Thai Baht (THB)", value: "THB" },
    { label: "Indonesian Rupiah (IDR)", value: "IDR" },
    { label: "South African Rand (ZAR)", value: "ZAR" },
    { label: "Turkish Lira (TRY)", value: "TRY" },
    { label: "Bangladeshi Taka (BDT)", value: "BDT" },
  ];

  const timeZoneOptions = [
    {
      label: "Eastern Time (ET)",
      value: "America/New_York",
    },
    {
      label: "Pacific Time (PT)",
      value: "America/Los_Angeles",
    },
  ];

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-300 p-5 mt-5">
        <div className="flex gap-2 items-center">
          <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
            <Globe className="text-pink-600" size={20} />
          </div>
          <div>
            <p className="text-md font-semibold">Regional Settings</p>
            <p className="text-sm text-gray-500">
              Configure timezones and currency preferences
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-3">
          <div>
            <FormSelect
              name="time_zone"
              value={initialValues?.time_zone}
              options={timeZoneOptions}
              label="Time Zone"
              placeholder="Select timezone"
              onChange={(e: any) => handleChange(e)}
            />
          </div>
          <div>
            <FormSelect
              name="currency"
              value={initialValues?.currency}
              options={currencyOptions}
              label="Currency"
              placeholder="Select currency"
              onChange={(e: any) => handleChange(e)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
