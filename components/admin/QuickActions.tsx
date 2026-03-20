import { Plus, Edit, Upload, Download, Settings, HelpCircle } from 'lucide-react'
import Link from 'next/link'

interface ActionItem {
  id: number
  icon: React.ReactNode
  title: string
  description: string
  href: string
  color: string
}

const actions: ActionItem[] = [
  {
    id: 1,
    icon: <Plus className="h-6 w-6" />,
    title: '添加产品',
    description: '添加新产品到目录',
    href: '/admin/products/new',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 2,
    icon: <Edit className="h-6 w-6" />,
    title: '编辑内容',
    description: '更新网站页面内容',
    href: '/admin/content',
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 3,
    icon: <Upload className="h-6 w-6" />,
    title: '上传文件',
    description: '上传技术文档和图片',
    href: '/admin/upload',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 4,
    icon: <Download className="h-6 w-6" />,
    title: '导出数据',
    description: '导出订单和客户数据',
    href: '/admin/export',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    id: 5,
    icon: <Settings className="h-6 w-6" />,
    title: '系统设置',
    description: '配置网站参数',
    href: '/admin/settings',
    color: 'bg-gray-50 text-gray-600',
  },
  {
    id: 6,
    icon: <HelpCircle className="h-6 w-6" />,
    title: '帮助中心',
    description: '查看使用文档',
    href: '/admin/help',
    color: 'bg-red-50 text-red-600',
  },
]

export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">快捷操作</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {actions.map((action) => (
          <Link
            key={action.id}
            href={action.href}
            className="block p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all"
          >
            <div className={`p-3 rounded-lg ${action.color} w-fit mb-3`}>
              {action.icon}
            </div>
            <h4 className="font-medium text-gray-900 mb-1">{action.title}</h4>
            <p className="text-sm text-gray-500">{action.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}