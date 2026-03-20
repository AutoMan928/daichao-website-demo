'use client'

import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  Newspaper, 
  MessageSquare,
  Settings,
  Users,
  BarChart,
  HelpCircle,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
  {
    title: '仪表盘',
    icon: <LayoutDashboard className="h-5 w-5" />,
    href: '/admin',
    exact: true,
  },
  {
    title: '产品管理',
    icon: <Package className="h-5 w-5" />,
    href: '/admin/products',
    children: [
      { title: '所有产品', href: '/admin/products' },
      { title: '添加产品', href: '/admin/products/new' },
      { title: '产品分类', href: '/admin/products/categories' },
    ],
  },
  {
    title: '案例管理',
    icon: <FileText className="h-5 w-5" />,
    href: '/admin/cases',
    children: [
      { title: '所有案例', href: '/admin/cases' },
      { title: '添加案例', href: '/admin/cases/new' },
    ],
  },
  {
    title: '新闻管理',
    icon: <Newspaper className="h-5 w-5" />,
    href: '/admin/news',
    children: [
      { title: '所有新闻', href: '/admin/news' },
      { title: '添加新闻', href: '/admin/news/new' },
      { title: '新闻分类', href: '/admin/news/categories' },
    ],
  },
  {
    title: '技术文档',
    icon: <HelpCircle className="h-5 w-5" />,
    href: '/admin/tech',
    children: [
      { title: '所有文档', href: '/admin/tech' },
      { title: '添加文档', href: '/admin/tech/new' },
      { title: 'FAQ管理', href: '/admin/tech/faq' },
    ],
  },
  {
    title: '联系表单',
    icon: <MessageSquare className="h-5 w-5" />,
    href: '/admin/contact',
    badge: 5,
  },
  {
    title: '用户管理',
    icon: <Users className="h-5 w-5" />,
    href: '/admin/users',
    role: 'ADMIN',
  },
  {
    title: '数据分析',
    icon: <BarChart className="h-5 w-5" />,
    href: '/admin/analytics',
  },
  {
    title: '系统设置',
    icon: <Settings className="h-5 w-5" />,
    href: '/admin/settings',
    role: 'ADMIN',
  },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r min-h-[calc(100vh-4rem)]">
      <div className="p-4">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800">管理后台</h2>
          <p className="text-sm text-gray-500">北京聚华兴联科技有限公司</p>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = item.exact 
              ? pathname === item.href
              : pathname?.startsWith(item.href) || false
            
            const hasChildren = item.children && item.children.length > 0

            return (
              <div key={item.href} className="space-y-1">
                <Link
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.title}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {item.badge && (
                      <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    {hasChildren && (
                      <ChevronRight className={`h-4 w-4 transition-transform ${
                        isActive ? 'rotate-90' : ''
                      }`} />
                    )}
                  </div>
                </Link>

                {/* 子菜单 */}
                {hasChildren && isActive && (
                  <div className="ml-10 space-y-1">
                    {item.children!.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`flex items-center px-3 py-2 rounded-lg text-sm transition ${
                          pathname === child.href
                            ? 'bg-blue-100 text-blue-600'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* 底部信息 */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="px-3">
            <p className="text-sm text-gray-500 mb-2">系统状态</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">数据库</span>
                <span className="text-green-600 font-medium">正常</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">存储空间</span>
                <span className="text-blue-600 font-medium">85%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">最后更新</span>
                <span className="text-gray-500">刚刚</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}