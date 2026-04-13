import { auth, clerkClient } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Users } from 'lucide-react'
import AssignRoleButton from './assign-role-button'

export default async function UsersPage() {
  const { userId, sessionClaims } = await auth()
  if (!userId) redirect('/sign-in')
  if (sessionClaims?.metadata?.role !== 'super_admin') redirect('/')

  const client = await clerkClient()
  const { data: users } = await client.users.getUserList({ limit: 50 })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#16213e]">Users</h1>
        <p className="text-gray-500 mt-1">Manage user roles across the platform.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-4 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <span>Name</span>
          <span>Email</span>
          <span>Current Role</span>
          <span>Change Role</span>
        </div>

        {users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <Users className="w-10 h-10 mb-3 opacity-20" />
            <p className="text-sm">No users yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {users.map((user) => {
              const role = (user.publicMetadata?.role as string) || 'customer'
              const email = user.emailAddresses[0]?.emailAddress || '—'
              const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'No name'
              return (
                <div key={user.id} className="grid grid-cols-4 px-6 py-4 items-center text-sm">
                  <span className="font-medium text-gray-800">{name}</span>
                  <span className="text-gray-500 truncate">{email}</span>
                  <span>
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                      role === 'super_admin'   ? 'bg-purple-100 text-purple-700' :
                      role === 'market_admin'  ? 'bg-blue-100 text-blue-700' :
                      role === 'seller'        ? 'bg-green-100 text-green-700' :
                                                 'bg-gray-100 text-gray-600'
                    }`}>
                      {role.replace('_', ' ')}
                    </span>
                  </span>
                  <AssignRoleButton userId={user.id} currentRole={role} />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
