import { Wallet, Tag, ChevronUp, ArrowUpCircle } from "lucide-react";

export default function OrderSummary() {
  return (
    <div className="bg-transparent">
      {/* Main Heading */}
      <h2 className="text-[28px] font-bold text-gray-900 mb-6">
        Order Summary
      </h2>

      {/* Top Plan Card */}
      <div className="bg-white border border-blue-100 rounded-xl p-5 mb-5 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-[32px] font-bold text-gray-900 leading-tight">
              ₹4,999
              <span className="text-[15px] font-normal text-gray-500 ml-1">
                /month
              </span>
            </h3>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Includes 5,000 credits/mo.
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] font-bold text-blue-600 tracking-widest uppercase mb-0.5">
              SELECTED PLAN
            </p>
            <p className="font-bold text-gray-900 text-base">Startup</p>
          </div>
        </div>

        <button className="w-full mt-5 border border-blue-200 bg-blue-50/50 text-[#2563eb] rounded-full py-2.5 text-[15px] font-bold flex items-center justify-center gap-2.5 hover:bg-blue-100 transition">
          <ArrowUpCircle size={18} strokeWidth={2} />
          Upgrade to Growth Plan
        </button>
      </div>

      {/* Main Details Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
        
        {/* Wallet Balance */}
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center gap-3">
            <div className="text-blue-500">
              <Wallet size={20} strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Wallet Balance</p>
              <p className="text-[11px] font-medium text-gray-500 mt-0.5">
                ₹500.00 available
              </p>
            </div>
          </div>
          <button className="border border-blue-100 text-blue-600 px-5 py-1.5 rounded-md text-[13px] font-semibold hover:bg-blue-50 transition">
            Apply
          </button>
        </div>

        <div className="h-px bg-gray-100 -mx-5 mb-4"></div>

        {/* Apply Coupon */}
        <div className="pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Tag size={16} className="text-gray-600 transform -scale-x-100" />
              <span className="text-sm font-bold text-gray-900">Apply Coupon</span>
            </div>
            <ChevronUp size={16} className="text-gray-400" />
          </div>

          {/* Coupon Input */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter coupon code"
              className="flex-1 border border-gray-200 rounded-md px-3 py-2.5 text-[13px] outline-none focus:ring-1 focus:ring-blue-500 transition"
            />
            <button className="border border-blue-100 text-blue-600 px-5 py-2.5 rounded-md text-[13px] font-semibold hover:bg-blue-50 transition">
              Apply
            </button>
          </div>

          {/* Coupons List */}
          <div className="space-y-2.5">
            
            {/* Selected Radio */}
            <label className="flex items-center justify-between border-[1.5px] border-blue-400 bg-blue-50/20 rounded-lg p-3 cursor-pointer">
              <div>
                <p className="font-bold text-[13px] text-gray-900">
                  WELCOME20{" "}
                  <span className="font-normal text-[11px] text-gray-400 ml-1">
                    20% off on your first month
                  </span>
                </p>
              </div>
              <div className="w-[18px] h-[18px] rounded-full border-[5px] border-blue-600 bg-white"></div>
            </label>

            {/* Unselected Radio */}
            <label className="flex items-center justify-between border border-gray-200 rounded-lg p-3 cursor-pointer hover:bg-gray-50 transition">
              <div>
                <p className="font-bold text-[13px] text-gray-900">
                  ANNUAL50{" "}
                  <span className="font-normal text-[11px] text-gray-400 ml-1">
                    50% off on annual plans
                  </span>
                </p>
              </div>
              <div className="w-[18px] h-[18px] rounded-full border border-blue-300 bg-white"></div>
            </label>

          </div>
        </div>

        <div className="h-px bg-gray-100 -mx-5 mb-4"></div>

        {/* Pricing */}
        <div className="space-y-3 pb-5">
          <div className="flex justify-between text-[13px]">
            <span className="text-gray-500 font-medium">Subtotal</span>
            <span className="font-bold text-gray-900">₹14,999.00</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span className="text-gray-500 font-medium">Tax (18% GST)</span>
            <span className="font-bold text-gray-900">₹1,079.64</span>
          </div>
        </div>

        <div className="h-px bg-gray-100 -mx-5 mb-5"></div>

        {/* Total */}
        <div className="flex justify-between items-center mb-6">
          <span className="font-bold text-[17px] text-gray-900">Total due today</span>
          <span className="text-[26px] font-bold text-[#2563eb] tracking-tight">
            16,078.64
          </span>
        </div>

        <button className="w-full bg-[#2563eb] hover:bg-blue-700 transition text-white py-3 rounded-lg text-sm font-semibold">
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}