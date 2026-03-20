'use client'

import { Bell, Search, User, LogOut } from 'lucide-react'
import { signOut } from 'next-auth/react'

interface AdminHeaderProps {
  user?: {
    name?: string | null
    email?: string | null
    role?: string
  }
}

export default function AdminHeader({ user }: AdminHeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* 搜索框 */}
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="search"
                placeholder="搜索..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* 右侧功能区 */}
          <div className="flex items-center space-x-4">
            {/* 通知 */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
              <Bell className="h-6 w-6" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>

            {/* 用户信息 */}
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="font-medium text-gray-900">{user?.name || '管理员'}</p>
                <p className="text-sm text-gray-500">
                  {user?.role === 'ADMIN' ? '超级管理员' : 
                   user?.role === 'EDITOR' ? '内容编辑' : '查看者'}
                </p>
              </div>
              <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-blue-600" />
              </div>
            </div>

            {/* 退出登录 */}
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
              title="退出登录"
            >
              <LogOut className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}