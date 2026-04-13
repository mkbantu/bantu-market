import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Navbar from '@/components/layout/navbar'

export default async function SellerDashboard() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const user = await currentUser()
  const firstName = user?.firstName || 'Seller'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-10 w-full">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#16213e]">Welcome, {firstName}</h1>
          <p className="text-gray-500 mt-1">Manage your products and storefront from here.</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Total Products', value: '0' },
            { label: 'Orders Received', value: '0' },
            { label: 'Total Revenue', value: '0 RWF' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-3xl font-bold text-[#16213e] mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="font-semibold text-[#16213e] mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <button className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-[#16213e] hover:bg-[#e8edf7] transition-all text-left">
              <div className="w-9 h-9 rounded-lg bg-[#16213e] flex items-center justify-center text-white font-bold text-sm">+</div>
              <div>
                <p className="font-medium text-[#16213e]">Add Product</p>
                <p className="text-xs text-gray-400">List a new product in your store</p>
              </div>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-[#16213e] hover:bg-[#e8edf7] transition-all text-left">
              <div className="w-9 h-9 rounded-lg bg-[#16213e] flex items-center justify-center text-white font-bold text-sm">↗</div>
              <div>
                <p className="font-medium text-[#16213e]">View My Storefront</p>
                <p className="text-xs text-gray-400">See your public seller page</p>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
