import { Building, Target, Users, Award } from 'lucide-react'
import Link from 'next/link'

const values = [
  {
    icon: Target,
    title: '使命',
    description: '为客户提供高品质的橡胶制品解决方案，推动行业技术进步。',
  },
  {
    icon: Building,
    title: '愿景',
    description: '成为全球领先的橡胶制品供应商，打造百年企业品牌。',
  },
  {
    icon: Users,
    title: '价值观',
    description: '诚信为本、质量第一、客户至上、创新发展。',
  },
  {
    icon: Award,
    title: '承诺',
    description: '持续改进，追求卓越，为客户创造最大价值。',
  },
]

const departments = [
  {
    name: '研发部',
    description: '负责新产品开发、材料研究和工艺改进',
    teamSize: 12,
  },
  {
    name: '生产部',
    description: '负责产品生产、质量控制和设备维护',
    teamSize: 35,
  },
  {
    name: '质检部',
    description: '负责原材料、半成品和成品的质量检测',
    teamSize: 8,
  },
  {
    name: '销售部',
    description: '负责客户开发、订单管理和售后服务',
    teamSize: 10,
  },
  {
    name: '技术部',
    description: '负责技术支持、模具设计和工艺指导',
    teamSize: 6,
  },
  {
    name: '行政部',
    description: '负责公司运营、人力资源和后勤保障',
    teamSize: 5,
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-narrow text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">关于我们</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            北京聚华兴联科技有限公司 - 专业橡胶制品制造商，20年行业经验，
            致力于为客户提供最优质的橡胶制品和最专业的服务。
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">公司简介</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  北京聚华兴联科技有限公司成立于2004年，是一家专业从事橡胶制品
                  研发、生产与销售的高新技术企业。公司总部位于北京经济技术开发区，
                  拥有20,000平方米的现代化生产基地。
                </p>
                <p>
                  我们拥有先进的生产设备、严格的质量控制体系和专业的技术团队，
                  产品广泛应用于汽车、电子、医疗、建筑、家电等多个领域。
                </p>
                <p>
                  公司始终坚持以客户为中心，以质量求生存，以创新求发展，
                  已通过ISO9001质量管理体系认证，并获得高新技术企业认定。
                </p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">核心优势</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">技术实力</h4>
                    <p className="text-gray-600 text-sm mt-1">
                      拥有10多项专利技术，50+专业技术人员
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">生产规模</h4>
                    <p className="text-gray-600 text-sm mt-1">
                      20,000㎡生产基地，年产能超过5000吨
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">质量保证</h4>
                    <p className="text-gray-600 text-sm mt-1">
                      ISO9001认证，99.5%产品合格率
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">客户服务</h4>
                    <p className="text-gray-600 text-sm mt-1">
                      500+成功案例，服务全球20多个国家和地区
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            企业文化
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organization Structure */}
      <section className="section-padding bg-white">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            组织架构
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:border-primary-300 hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {dept.name}
                </h3>
                <p className="text-gray-600 mb-4">{dept.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {dept.teamSize}人团队
                  </span>
                  <Link
                    href={`/about/departments/${dept.name.toLowerCase()}`}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    了解更多 →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-narrow text-center">
          <h2 className="text-3xl font-bold mb-6">与我们合作</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            无论您是需要标准产品还是定制解决方案，我们都将为您提供专业的服务。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-primary-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              立即咨询
            </Link>
            <Link
              href="/products"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              查看产品
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}