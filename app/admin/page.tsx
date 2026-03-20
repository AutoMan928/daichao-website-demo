import { 
  Package, 
  FileText, 
  Newspaper, 
  MessageSquare, 
  Users, 
  TrendingUp,
  Download,
  Eye
} from 'lucide-react'
import StatCard from '@/components/admin/StatCard'
import RecentActivity from '@/components/admin/RecentActivity'
import QuickActions from '@/components/admin/QuickActions'

export default function AdminDashboard() {
  const stats: Array<{
    title: string
    value: string
    change: string
    icon: React.ReactNode
    color: 'blue' | 'green' | 'purple' | 'orange' | 'red'
  }> = [
    {
      title: '产品总数',
      value: '24',
      change: '+12%',
      icon: <Package className="h-6 w-6" />,
      color: 'blue',
    },
    {
      title: '案例数量',
      value: '18',
      change: '+8%',
      icon: <FileText className="h-6 w-6" />,
      color: 'green',
    },
    {
      title: '新闻文章',
      value: '32',
      change: '+15%',
      icon: <Newspaper className="h-6 w-6" />,
      color: 'purple',
    },
    {
      title: '待处理联系',
      value: '5',
      change: '-2',
      icon: <MessageSquare className="h-6 w-6" />,
      color: 'orange',
    },
  ]

  const chartData = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
    datasets: [
      {
        label: '网站访问量',
        data: [1200, 1900, 3000, 5000, 2000, 3000],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
      },
      {
        label: '询价数量',
        data: [400, 600, 800, 1200, 900, 1100],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
      },
    ],
  }

  return (
    <div className="space-y-6">
      {/* 欢迎标题 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">欢迎回来，管理员</h1>
        <p className="text-gray-600">以下是您网站的最新数据和统计信息</p>
      </div>

      {/* 统计数据卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：图表和快速操作 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 访问统计图表 */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">网站流量统计</h3>
                <p className="text-sm text-gray-500">过去6个月的访问数据</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-lg">
                  本月
                </button>
                <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  季度
                </button>
                <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  年度
                </button>
              </div>
            </div>

            {/* 图表占位 */}
            <div className="h-64 bg-gradient-to-b from-gray-50 to-white rounded-lg border border-gray-200 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500">图表展示区域</p>
                <p className="text-sm text-gray-400">访问量: 5,000 ↑ 12%</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-800">5,240</div>
                <div className="text-sm text-gray-500">总访问量</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-800">1,280</div>
                <div className="text-sm text-gray-500">独立访客</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-800">2m 30s</div>
                <div className="text-sm text-gray-500">平均停留</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-800">42%</div>
                <div className="text-sm text-gray-500">跳出率</div>
              </div>
            </div>
          </div>

          {/* 快速操作 */}
          <QuickActions />
        </div>

        {/* 右侧：最近活动和系统状态 */}
        <div className="space-y-6">
          {/* 最近活动 */}
          <RecentActivity />

          {/* 系统状态 */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">系统状态</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">服务器负载</span>
                  <span className="text-sm text-green-600">正常</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-3/4"></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">数据库连接</span>
                  <span className="text-sm text-green-600">正常</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-2/3"></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">存储空间</span>
                  <span className="text-sm text-yellow-600">85%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 w-85/100"></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">API响应</span>
                  <span className="text-sm text-green-600">快速</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-4/5"></div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">最后备份</span>
                <span className="font-medium">2026-03-14 18:30</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-gray-600">下次备份</span>
                <span className="font-medium">2026-03-15 02:00</span>
              </div>
            </div>
          </div>

          {/* 资源下载 */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">资源下载</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:shadow transition">
                <div className="flex items-center space-x-3">
                  <Download className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <p className="font-medium text-gray-800">月度报告</p>
                    <p className="text-sm text-gray-500">2026年3月</p>
                  </div>
                </div>
                <Eye className="h-5 w-5 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:shadow transition">
                <div className="flex items-center space-x-3">
                  <Download className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <p className="font-medium text-gray-800">用户数据</p>
                    <p className="text-sm text-gray-500">CSV格式</p>
                  </div>
                </div>
                <Eye className="h-5 w-5 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:shadow transition">
                <div className="flex items-center space-x-3">
                  <Download className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <p className="font-medium text-gray-800">系统日志</p>
                    <p className="text-sm text-gray-500">最近7天</p>
                  </div>
                </div>
                <Eye className="h-5 w-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}