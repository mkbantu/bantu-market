import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function DashboardRedirect() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const user = await currentUser()
  const role = user?.publicMetadata?.role as string | undefined

  if (role === 'super_admin') redirect('/super-admin')
  if (role === 'market_admin') redirect('/admin')

  // Default: seller dashboard
  redirect('/seller')
}
