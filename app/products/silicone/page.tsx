import Link from 'next/link'

export default function SiliconeProductsPage() {
  return (
    <div className="container-wide section-padding">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">硅胶件产品</h1>
        <p className="text-gray-600 mb-6">
          专业生产各类硅胶制品，广泛应用于电子、医疗、汽车、家电等行业。
        </p>
        <div className="flex items-center text-sm text-gray-500">
          <Link href="/" className="hover:text-primary-600">首页</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-primary-600">产品中心</Link>
          <span className="mx-2">/</span>
          <span>硅胶件</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">产品特点</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>耐高温：-60℃ ~ 250℃</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>优异的耐老化性能</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>良好的电绝缘性能</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>环保无毒，符合食品级标准</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>柔软弹性好，密封性能优异</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">应用领域</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-2">电子行业</h3>
                <p className="text-sm text-gray-600">键盘按键、密封圈、绝缘垫片</p>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-2">医疗行业</h3>
                <p className="text-sm text-gray-600">医疗器械密封件、导管、呼吸面罩</p>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-2">汽车行业</h3>
                <p className="text-sm text-gray-600">发动机密封件、线束护套、减震垫</p>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-semibold mb-2">家电行业</h3>
                <p className="text-sm text-gray-600">烤箱密封条、咖啡机配件、洗衣机密封</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">技术参数</h3>
            <div className="space-y-3">
              <div>
                <span className="font-medium">硬度范围：</span>
                <span className="text-gray-600">20-80 Shore A</span>
              </div>
              <div>
                <span className="font-medium">拉伸强度：</span>
                <span className="text-gray-600">≥ 5 MPa</span>
              </div>
              <div>
                <span className="font-medium">伸长率：</span>
                <span className="text-gray-600">≥ 300%</span>
              </div>
              <div>
                <span className="font-medium">撕裂强度：</span>
                <span className="text-gray-600">≥ 15 kN/m</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">获取样品</h3>
            <p className="text-gray-600 mb-4">
              欢迎申请免费样品，我们的工程师将为您提供专业建议。
            </p>
            <Link
              href="/contact/sample"
              className="btn-primary block text-center"
            >
              申请样品
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">相关产品</h3>
            <div className="space-y-3">
              <Link href="/products/fluoro" className="block text-primary-600 hover:text-primary-700">
                氟胶件产品
              </Link>
              <Link href="/products/rubber" className="block text-primary-600 hover:text-primary-700">
                橡胶制品
              </Link>
              <Link href="/products/lighting" className="block text-primary-600 hover:text-primary-700">
                灯具配件
              </Link>
              <Link href="/products/sealing" className="block text-primary-600 hover:text-primary-700">
                门窗密封条
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}