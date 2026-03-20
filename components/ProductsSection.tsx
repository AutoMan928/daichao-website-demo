import Link from 'next/link'
import { ArrowRight, Droplets, Shield, Zap, Building, Car } from 'lucide-react'

const productCategories = [
  {
    name: '硅胶件',
    icon: Droplets,
    description: '耐高温、耐老化、环保无毒，适用于食品、医疗等行业',
    applications: ['食品机械', '医疗器械', '电子电器'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: '氟胶件',
    icon: Shield,
    description: '耐油、耐化学腐蚀、耐高温，适用于汽车、化工等行业',
    applications: ['汽车配件', '化工设备', '石油机械'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: '橡胶制品',
    icon: Zap,
    description: '弹性好、耐磨、减震，适用于工业、建筑等行业',
    applications: ['工业设备', '建筑机械', '运动器材'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: '灯具配件',
    icon: Building,
    description: '耐候性好、绝缘性能优异，适用于室内外照明',
    applications: ['室内照明', '户外灯具', '景观照明'],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    name: '门窗密封条',
    icon: Car,
    description: '密封性能好、耐老化，适用于建筑、汽车等行业',
    applications: ['建筑门窗', '汽车密封', '集装箱'],
    color: 'from-red-500 to-rose-500',
  },
]

export default function ProductsSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            产品与服务
          </h2>
          <p className="text-lg text-gray-600">
            我们提供多种橡胶制品，满足不同行业的应用需求，
            支持定制化设计和生产。
          </p>
        </div>

        {/* Product Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Category Header */}
              <div className={`p-6 bg-gradient-to-r ${category.color}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Category Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-6">{category.description}</p>
                
                {/* Applications */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">应用领域</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.applications.map((app, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                    <span>多种硬度可选</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                    <span>支持定制颜色</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                    <span>提供样品测试</span>
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={`/products/${category.name.toLowerCase()}`}
                  className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700"
                >
                  查看详情
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Service */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">定制化服务</h3>
              <p className="mb-6">
                我们有专业的设计团队，可以根据您的图纸或样品进行定制开发，
                提供从设计、模具制作到批量生产的一站式服务。
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>支持3D图纸设计</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>快速模具制作</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>小批量试产</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>批量生产交付</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <Link
                href="/contact"
                className="inline-flex items-center bg-white text-primary-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                咨询定制方案
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}