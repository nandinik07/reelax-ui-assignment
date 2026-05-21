import { ChevronDown } from "lucide-react";

export default function BillingForm() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">

      {/* Heading */}
      <h2 className="text-[28px] font-bold text-gray-900 mb-2">
        Review your details
      </h2>

      <p className="text-[18px] font-bold text-gray-600 mb-8">
        Billing Information
      </p>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

        {/* Company Name */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">Company Name</label>
          <input
            type="text"
            placeholder="abhigyan"
            className="border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">Email</label>
          <input
            type="email"
            placeholder="abhigyan.pandey@getreelax.com"
            className="border border-gray-200 bg-gray-50/30 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* GST Number */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">
            GST Number <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            placeholder="GST Number"
            className="border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* PAN Number */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">
            PAN Number <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            placeholder="PAN Number"
            className="border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* Premise/House no. */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">Premise/House no.</label>
          <input
            type="text"
            placeholder="Premise/House no."
            className="border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* Street */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">Street</label>
          <input
            type="text"
            placeholder="Street"
            className="border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* State (Dropdown) */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">State</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Select state"
              className="w-full border border-gray-200 bg-gray-50/50 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-500 cursor-pointer text-gray-600"
              readOnly
            />
            <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none" />
          </div>
        </div>

        {/* City (Dropdown) */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">City</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Select city"
              className="w-full border border-gray-200 bg-gray-50/50 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-500 cursor-pointer text-gray-600"
              readOnly
            />
            <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none" />
          </div>
        </div>

        {/* Country */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">Country</label>
          <input
            type="text"
            placeholder="India"
            className="border border-gray-200 bg-gray-50/30 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

        {/* Pin Code */}
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-gray-800">Pin Code</label>
          <input
            type="text"
            placeholder="Pincode"
            className="border border-gray-200 bg-gray-50/30 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition placeholder-gray-400"
          />
        </div>

      </div>
      

      {/* Buttons */}
      <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row justify-end gap-4 mt-10">

        <button className="border border-gray-200 font-bold text-[15px] text-gray-800 px-8 py-3 rounded-md hover:bg-gray-50 transition">
          Cancel
        </button>

        <button className="bg-[#1977F2] hover:bg-blue-800 font-bold text-[15px] text-white px-8 py-3 rounded-md transition shadow-sm">
          Save Details
        </button>

      </div>

    </div>
  );
}