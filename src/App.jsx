import Header from "./components/layout/Header"
import BillingForm from "./components/dashboard/BillingForm"
import OrderSummary from "./components/dashboard/OrderSummary"

function App() {
  return (
    <div className="min-h-screen bg-[#f5f7fb]">

      <Header />

      <div className="max-w-[1180px] mx-auto p-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2">
          <BillingForm />
        </div>

        <div>
          <OrderSummary />
        </div>

      </div>

    </div>
  )
}

export default App