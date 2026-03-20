import { CheckCircle, Clock, AlertCircle } from 'lucide-react'

interface ActivityItem {
  id: number
  type: 'success' | 'pending' | 'warning'
  title: string
  description: string
  time: string
}

const activities: ActivityItem[] = [
  {
    id: 1,
    type: 'success',
    title: '新产品发布',
    description: '硅胶密封件系列已上线',
    time: '10分钟前',
  },
  {
    id: 2,
    type: 'pending',
    title: '样品申请',
    description: '客户申请氟胶件样品',
    time: '30分钟前',
  },
  {
    id: 3,
    type: 'warning',
    title: '库存提醒',
    description: '橡胶制品库存低于安全线',
    time: '1小时前',
  },
  {
    id: 4,
    type: 'success',
    title: '订单完成',
    description: '完成灯具配件批量订单',
    time: '2小时前',
  },
  {
    id: 5,
    type: 'pending',
    title: '技术支持',
    description: '客户咨询安装问题',
    time: '3小时前',
  },
]

const typeIcons = {
  success: CheckCircle,
  pending: Clock,
  warning: AlertCircle,
}

const typeColors = {
  success: 'text-green-600 bg-green-50',
  pending: 'text-blue-600 bg-blue-50',
  warning: 'text-orange-600 bg-orange-50',
}

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">最近活动</h2>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = typeIcons[activity.type]
          return (
            <div key={activity.id} className="flex items-start">
              <div className={`p-2 rounded-lg ${typeColors[activity.type]} mr-4`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{activity.title}</h4>
                <p className="text-sm text-gray-500">{activity.description}</p>
              </div>
              <div className="text-sm text-gray-400">{activity.time}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}