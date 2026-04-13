import Navbar from '@/components/layout/navbar'
import { MapPin } from 'lucide-react'

export default function MarketsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-12 w-full">
        <h1 className="text-3xl font-bold text-[#16213e] mb-2">Markets</h1>
        <p className="text-gray-500 mb-10">Browse all registered markets on the platform.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Pilot market card */}
          <div className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <div className="h-36 bg-[#16213e] flex items-center justify-center">
              <span className="text-white font-bold text-xl">Rubavu Modern Market</span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-3">
                <MapPin className="w-3.5 h-3.5" />
                Gisenyi, Rwanda
              </div>
              <p className="text-gray-500 text-sm">1,500 stalls · 4 floors · Managed by RICO Ltd</p>
              <div className="mt-4">
                <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                  Active · Pilot Market
                </span>
              </div>
            </div>
          </div>
          {/* More markets coming soon */}
          <div className="rounded-2xl border border-dashed border-gray-200 p-6 flex flex-col items-center justify-center text-center text-gray-400 min-h-[200px]">
            <p className="font-medium mb-1">More markets coming soon</p>
            <p className="text-sm">Nyabugogo, Kimironko, and more</p>
          </div>
        </div>
      </main>
    </div>
  )
}
