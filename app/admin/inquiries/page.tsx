export default function InquiriesPage() {
  const inquiries = [
    { id: 1, name: '张三', company: 'ABC公司', product: '硅胶密封圈', date: '2026-03-17', status: '待处理' },
    { id: 2, name: '李四', company: 'XYZ工厂', product: '氟胶O型圈', date: '2026-03-16', status: '已回复' },
    { id: 3, name: '王五', company: '123企业', product: '橡胶减震垫', date: '2026-03-15', status: '已完成' },
    { id: 4, name: '赵六', company: '测试公司', product: 'LED灯密封条', date: '2026-03-14', status: '待处理' },
    { id: 5, name: '钱七', company: '示例工厂', product: '门窗密封胶条', date: '2026-03-13', status: '已回复' },
  ]

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">询价管理</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">姓名</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">公司</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">产品</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {inquiries.map((inquiry) => (
              <tr key={inquiry.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{inquiry.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{inquiry.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{inquiry.company}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{inquiry.product}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{inquiry.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    inquiry.status === '待处理' ? 'bg-yellow-100 text-yellow-800' :
                    inquiry.status === '已回复' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {inquiry.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">查看</button>
                  <button className="text-green-600 hover:text-green-900">回复</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
