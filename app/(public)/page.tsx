import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Navbar from '@/components/layout/navbar'
import { ShoppingBag, Store, Shield, TrendingUp, MapPin, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#16213e] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm px-4 py-1.5 rounded-full mb-6">
            <MapPin className="w-3.5 h-3.5" />
            Pilot: Rubavu Modern Market, Rwanda
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Every seller deserves a<br />
            <span className="text-blue-300">digital storefront</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
            Bantu Market connects buyers with verified sellers from modern markets across Rwanda.
            Browse products, discover stalls, and shop from anywhere — no WhatsApp status required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/markets">
              <Button size="lg" className="bg-white text-[#16213e] hover:bg-gray-100 font-semibold w-full sm:w-auto">
                Browse Markets
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button size="lg" className="border-2 border-white text-white bg-transparent hover:bg-white/10 w-full sm:w-auto">
                Register as Seller
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0f3460] text-white py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center">
          {[
            { value: '1,500+', label: 'Stalls at Rubavu Market' },
            { value: '4', label: 'Floors of products' },
            { value: '2025', label: 'Market opened' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl md:text-3xl font-bold text-blue-300">{stat.value}</p>
              <p className="text-sm text-gray-300 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#16213e] text-center mb-4">How it works</h2>
          <p className="text-gray-500 text-center mb-14">Simple for sellers. Easy for buyers.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Store className="w-6 h-6 text-[#16213e]" />,
                title: 'Market registers',
                desc: 'The market authority joins the platform and approves their verified sellers.',
              },
              {
                icon: <ShoppingBag className="w-6 h-6 text-[#16213e]" />,
                title: 'Sellers list products',
                desc: 'Each approved seller gets a personal page to showcase and promote their products.',
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-[#16213e]" />,
                title: 'Customers discover & buy',
                desc: 'Anyone in Rwanda — or beyond — can browse products and place orders via mobile money.',
              },
            ].map((step, i) => (
              <div key={step.title} className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-[#e8edf7] flex items-center justify-center mb-4">
                  {step.icon}
                </div>
                <span className="text-xs font-bold text-[#16213e] uppercase tracking-widest mb-2">Step {i + 1}</span>
                <h3 className="font-semibold text-[#16213e] text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who benefits */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#16213e] text-center mb-14">Built for everyone in the market</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Sellers', desc: 'Get a digital page. Reach customers beyond your stall.', color: 'bg-blue-50 border-blue-100' },
              { title: 'Customers', desc: 'Browse verified products from all sellers in one place.', color: 'bg-green-50 border-green-100' },
              { title: 'Market Admins', desc: 'Manage your market and approve only verified sellers.', color: 'bg-yellow-50 border-yellow-100' },
              { title: 'Government (RRA)', desc: 'Track revenue across all markets for fair taxation.', color: 'bg-purple-50 border-purple-100' },
            ].map((card) => (
              <div key={card.title} className={`p-6 rounded-2xl border ${card.color}`}>
                <h3 className="font-bold text-[#16213e] mb-2">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-12 rounded-full bg-[#e8edf7] flex items-center justify-center mx-auto mb-6">
            <Shield className="w-6 h-6 text-[#16213e]" />
          </div>
          <h2 className="text-3xl font-bold text-[#16213e] mb-4">Trust built into the platform</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Only sellers verified by the market authority can register. No fake stores, no outsiders.
            Every transaction is recorded — supporting Rwanda&apos;s Vision 2050 goal of a transparent digital economy.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[#16213e] text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to go digital?</h2>
          <p className="text-gray-300 mb-8">Join Bantu Market and give your stall the online presence it deserves.</p>
          <Link href="/sign-up">
            <Button size="lg" className="bg-white text-[#16213e] hover:bg-gray-100 font-semibold">
              Register as a Seller
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1b35] text-gray-400 py-8 px-4 text-center text-sm">
        <p>© 2026 Bantu Market · Pilot: Rubavu Modern Market, Rwanda · Built with ricomarket.rw</p>
      </footer>
    </div>
  )
}
