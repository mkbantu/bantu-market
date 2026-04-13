import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { ShoppingBag } from 'lucide-react'

export default async function SellersPage() {
  const { userId, sessionClaims } = await auth()
  if (!userId) redirect('/sign-in')
  if (sessionClaims?.metadata?.role !== 'super_admin') redirect('/')

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#16213e]">Sellers</h1>
        <p className="text-gray-500 mt-1">All sellers registered across all markets.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-5 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <span>Shop Name</span>
          <span>Seller</span>
          <span>Market</span>
          <span>Products</span>
          <span>Status</span>
        </div>

        <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
          <ShoppingBag className="w-10 h-10 mb-3 opacity-20" />
          <p className="font-medium text-gray-500">No sellers yet</p>
          <p className="text-sm mt-1">Sellers will appear here once they register and are approved</p>
        </div>
      </div>
    </div>
  )
}
