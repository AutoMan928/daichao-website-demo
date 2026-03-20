import { CheckCircle, Factory, Target, Zap, Heart } from 'lucide-react'

const features = [
  {
    icon: Factory,
    title: '先进生产设备',
    description: '拥有全套自动化生产线，CNC加工中心，确保产品精度和质量一致性。',
  },
  {
    icon: CheckCircle,
    title: '严格质量控制',
    description: '通过ISO9001质量管理体系认证，每道工序都有严格的质量检测标准。',
  },
  {
    icon: Target,
    title: '定制化解决方案',
    description: '根据客户需求提供个性化设计和生产服务，满足特殊应用场景需求。',
  },
  {
    icon: Zap,
    title: '快速响应',
    description: '专业团队24小时内响应询价，样品3-7天交付，大货15-30天完成。',
  },
  {
    icon: Heart,
    title: '环保材料',
    description: '使用符合RoHS、REACH标准的环保材料，确保产品安全可靠。',
  },
]

export default function FeaturesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            为什么选择聚华兴联
          </h2>
          <p className="text-lg text-gray-600">
            我们致力于为客户提供最优质的橡胶制品和最专业的服务，
            从原材料到成品，每一个环节都精益求精。
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary-50 to-gray-50 rounded-2xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">99.5%</div>
              <div className="text-gray-700">产品合格率</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">24h</div>
              <div className="text-gray-700">快速报价响应</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">5000+</div>
              <div className="text-gray-700">模具库存</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}