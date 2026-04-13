import { auth, clerkClient } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export async function PATCH(req: Request) {
  const { sessionClaims } = await auth()
  if (sessionClaims?.metadata?.role !== 'super_admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  const { userId, role } = await req.json()
  const validRoles = ['customer', 'seller', 'market_admin', 'super_admin']

  if (!userId || !validRoles.includes(role)) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const client = await clerkClient()
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { role },
  })

  return NextResponse.json({ success: true })
}
