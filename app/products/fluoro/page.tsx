import Link from 'next/link'

export default function Page() {
  return (
    <div className="container-wide section-padding">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">氟胶件产品</h1>
        <p className="text-gray-600 mb-6">
          专业生产各类氟橡胶制品，具有优异的耐高温、耐油、耐化学腐蚀性能
        </p>
        <div className="flex items-center text-sm text-gray-500">
          <Link href="/" className="hover:text-primary-600">首页</Link>
          <span className="mx-2">/</span>
          <span>氟胶件产品</span>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-6">🚧</div>
          <h2 className="text-2xl font-semibold mb-4">页面建设中</h2>
          <p className="text-gray-600 mb-6">
            此页面正在紧张开发中，即将为您呈现精彩内容。
          </p>
          <div className="space-y-4">
            <p className="text-gray-500">
              预计上线时间：2024年6月
            </p>
            <Link
              href="/"
              className="inline-block btn-primary"
            >
              返回首页
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
