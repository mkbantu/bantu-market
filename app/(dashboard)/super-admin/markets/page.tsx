import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Store, MapPin, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function MarketsPage() {
  const { userId, sessionClaims } = await auth()
  if (!userId) redirect('/sign-in')
  if (sessionClaims?.metadata?.role !== 'super_admin') redirect('/')

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#16213e]">Markets</h1>
          <p className="text-gray-500 mt-1">All markets registered on the platform.</p>
        </div>
        <Link href="/super-admin/markets/new">
          <Button className="bg-[#16213e] hover:bg-[#0f3460] text-white">
            <Plus className="w-4 h-4 mr-2" /> Add Market
          </Button>
        </Link>
      </div>

      {/* Markets table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-4 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <span>Market Name</span>
          <span>Location</span>
          <span>Sellers</span>
          <span>Status</span>
        </div>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
          <Store className="w-10 h-10 mb-3 opacity-20" />
          <p className="font-medium text-gray-500">No markets yet</p>
          <p className="text-sm mt-1">Add your first market to get started</p>
          <Link href="/super-admin/markets/new" className="mt-4">
            <Button className="bg-[#16213e] hover:bg-[#0f3460] text-white">
              <Plus className="w-4 h-4 mr-2" /> Add First Market
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
