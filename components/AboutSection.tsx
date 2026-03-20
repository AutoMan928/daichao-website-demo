import Link from 'next/link'
import { Factory, Users, Award, Globe } from 'lucide-react'

const milestones = [
  { year: '2004', event: '公司成立，专注于橡胶制品生产' },
  { year: '2010', event: '引进第一条自动化生产线' },
  { year: '2015', event: '通过ISO9001质量管理体系认证' },
  { year: '2018', event: '扩建生产基地，产能提升300%' },
  { year: '2021', event: '获得高新技术企业认定' },
  { year: '2023', event: '产品出口至20多个国家和地区' },
]

export default function AboutSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              关于聚华兴联
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              北京聚华兴联科技有限公司成立于2004年，是一家专业从事橡胶制品
              研发、生产与销售的高新技术企业。公司拥有20年的行业经验，
              致力于为客户提供高品质的橡胶制品解决方案。
            </p>
            <p className="text-gray-600 mb-8">
              我们拥有先进的生产设备、严格的质量控制体系和专业的技术团队，
              产品广泛应用于汽车、电子、医疗、建筑、家电等多个领域。
              公司始终坚持以客户为中心，以质量求生存，以创新求发展。
            </p>

            {/* Company Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <Factory className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">20,000㎡</div>
                <div className="text-sm text-gray-600">生产基地</div>
              </div>
              <div className="text-center">
                <Users className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">技术团队</div>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">10+</div>
                <div className="text-sm text-gray-600">专利技术</div>
              </div>
              <div className="text-center">
                <Globe className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">20+</div>
                <div className="text-sm text-gray-600">出口国家</div>
              </div>
            </div>

            <Link
              href="/about"
              className="btn-primary inline-flex items-center"
            >
              了解更多
            </Link>
          </div>

          {/* Right Content - Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">发展历程</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary-200"></div>
              
              {/* Milestones */}
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative pl-12">
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1">
                      <div className="w-8 h-8 bg-primary-600 rounded-full border-4 border-white shadow-md flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm font-semibold text-primary-600 mb-1">
                        {milestone.year}
                      </div>
                      <div className="text-gray-700">{milestone.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quality Assurance */}
        <div className="mt-16 p-8 bg-gradient-to-r from-gray-50 to-primary-50 rounded-2xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-md mb-4">
                <div className="text-2xl font-bold text-primary-600">✓</div>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">原材料检验</h4>
              <p className="text-gray-600 text-sm">
                严格筛选供应商，每批原材料都经过专业检测
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-md mb-4">
                <div className="text-2xl font-bold text-primary-600">✓</div>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">生产过程控制</h4>
              <p className="text-gray-600 text-sm">
                实时监控生产参数，确保工艺稳定性和产品一致性
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-md mb-4">
                <div className="text-2xl font-bold text-primary-600">✓</div>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">成品检测</h4>
              <p className="text-gray-600 text-sm">
                每批产品都经过严格的功能测试和外观检查
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}