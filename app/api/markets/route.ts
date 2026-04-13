import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { sessionClaims } = await auth()
  if (sessionClaims?.metadata?.role !== 'super_admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  const body = await req.json()
  const { name, location, city, description, totalStalls } = body

  if (!name || !location || !city) {
    return NextResponse.json({ error: 'Name, location and city are required' }, { status: 400 })
  }

  const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

  // TODO: save to database once Supabase is connected
  // const market = await db.insert(markets).values({ name, slug, location, city, description, totalStalls }).returning()

  return NextResponse.json({ success: true, slug })
}

export async function GET() {
  // TODO: fetch from database once Supabase is connected
  // const allMarkets = await db.select().from(markets)
  return NextResponse.json({ markets: [] })
}
