export default function AdminDashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">后台管理系统</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">网站状态</h2>
          <p className="text-green-600">✅ 运行正常</p>
          <p>SSL证书: 有效</p>
          <p>Cloudflare: 已配置</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">快速操作</h2>
          <ul className="space-y-2">
            <li><a href="/admin/products" className="text-blue-600 hover:underline">产品管理</a></li>
            <li><a href="/admin/inquiries" className="text-blue-600 hover:underline">询价管理</a></li>
            <li><a href="/admin/content" className="text-blue-600 hover:underline">内容管理</a></li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">系统信息</h2>
          <p>域名: jhxl.cc</p>
          <p>服务器: 阿里云 ECS</p>
          <p>技术栈: Next.js + Tailwind CSS</p>
        </div>
      </div>
    </div>
  )
}
