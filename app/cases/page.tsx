'use client'

import { useState } from 'react'
import { Filter, Building, Car, Zap, Heart, Factory } from 'lucide-react'
import CaseStudyCard from '@/components/CaseStudyCard'

const industries = [
  { id: 'all', name: '全部行业', icon: Building },
  { id: 'automotive', name: '汽车行业', icon: Car },
  { id: 'electronics', name: '电子电器', icon: Zap },
  { id: 'medical', name: '医疗器械', icon: Heart },
  { id: 'industrial', name: '工业设备', icon: Factory },
]

// 模拟案例数据
const mockCases = [
  {
    id: '1',
    title: '汽车发动机密封解决方案',
    industry: '汽车行业',
    client: '某知名汽车制造商',
    challenge: '发动机高温高压环境下密封性能不足，导致机油泄漏',
    solution: '采用耐高温氟橡胶材料，优化密封结构设计，提高压缩永久变形性能',
    results: [
      '密封性能提升40%',
      '使用寿命延长至5年',
      '客户满意度达到98%',
    ],
    products: ['氟胶O型圈', '油封', '密封垫片'],
  },
  {
    id: '2',
    title: '医疗设备硅胶配件定制',
    industry: '医疗器械',
    client: '某医疗器械公司',
    challenge: '需要符合医疗级标准，耐高温消毒，生物相容性好',
    solution: '使用医疗级硅橡胶，通过FDA认证，优化模具设计确保精度',
    results: [
      '通过FDA和CE认证',
      '产品合格率99.8%',
      '交付周期缩短30%',
    ],
    products: ['硅胶密封圈', '导管接头', '呼吸面罩'],
  },
  {
    id: '3',
    title: '工业设备减震系统优化',
    industry: '工业设备',
    client: '某重工企业',
    challenge: '设备振动大，影响精度和使用寿命',
    solution: '设计多层复合减震结构，采用高弹性天然橡胶材料',
    results: [
      '振动降低60%',
      '设备精度提升25%',
      '维护成本减少40%',
    ],
    products: ['橡胶减震垫', '缓冲器', '防震脚垫'],
  },
  {
    id: '4',
    title: '电子设备防水密封方案',
    industry: '电子电器',
    client: '某消费电子品牌',
    challenge: '需要达到IP68防水等级，同时保持产品轻薄设计',
    solution: '开发超薄硅胶密封条，优化粘接工艺，确保长期可靠性',
    results: [
      '达到IP68防水等级',
      '厚度减少至0.5mm',
      '通过盐雾测试1000小时',
    ],
    products: ['硅胶密封条', '防水胶圈', '接口保护套'],
  },
  {
    id: '5',
    title: '建筑门窗节能密封系统',
    industry: '建筑建材',
    client: '某门窗制造企业',
    challenge: '门窗密封不严，导致能耗高、隔音效果差',
    solution: '采用三元乙丙橡胶材料，设计多腔体密封结构',
    results: [
      '节能效果提升35%',
      '隔音性能达到45dB',
      '使用寿命15年以上',
    ],
    products: ['门窗密封条', '幕墙胶条', '玻璃压条'],
  },
  {
    id: '6',
    title: '化工设备耐腐蚀密封',
    industry: '工业设备',
    client: '某化工企业',
    challenge: '强酸强碱环境下密封材料快速老化失效',
    solution: '选用特种氟橡胶材料，优化配方提高耐化学腐蚀性能',
    results: [
      '耐腐蚀性能提升5倍',
      '更换周期延长至2年',
      '安全事故率为零',
    ],
    products: ['耐腐蚀密封圈', '管道接头', '阀门密封'],
  },
]

export default function CasesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('all')
  const [expandedCase, setExpandedCase] = useState<string | null>(null)

  // 过滤案例
  const filteredCases = selectedIndustry === 'all' 
    ? mockCases 
    : mockCases.filter(caseItem => caseItem.industry === selectedIndustry)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-narrow text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">应用案例</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            我们为各行业客户提供专业的橡胶制品解决方案，
            以下是部分成功案例分享。
          </p>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="section-padding bg-white border-b">
        <div className="container-narrow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                行业案例
              </h2>
              <p className="text-gray-600 mt-1">
                探索我们在不同行业的成功解决方案
              </p>
            </div>
            <div className="flex items-center space-x-2 text-gray-500">
              <Filter className="h-5 w-5" />
              <span>筛选</span>
            </div>
          </div>

          {/* Industry Tabs */}
          <div className="flex flex-wrap gap-4">
            {industries.map(industry => {
              const Icon = industry.icon
              return (
                <button
                  key={industry.id}
                  onClick={() => setSelectedIndustry(industry.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${selectedIndustry === industry.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{industry.name}</span>
                </button>
              )
            })}
          </div>

          {/* Active Filter Info */}
          {selectedIndustry !== 'all' && (
            <div className="mt-6 p-4 bg-primary-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary-100 rounded">
                    {(() => {
                      const Icon = industries.find(i => i.id === selectedIndustry)?.icon || Building
                      return <Icon className="h-5 w-5 text-primary-600" />
                    })()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {industries.find(i => i.id === selectedIndustry)?.name} 案例
                    </h3>
                    <p className="text-sm text-gray-600">
                      找到 {filteredCases.length} 个相关案例
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedIndustry('all')}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  清除筛选
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Cases Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-narrow">
          {filteredCases.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCases.map(caseItem => (
                <CaseStudyCard
                  key={caseItem.id}
                  caseItem={caseItem}
                  expanded={expandedCase === caseItem.id}
                  onToggle={() => setExpandedCase(
                    expandedCase === caseItem.id ? null : caseItem.id
                  )}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                未找到相关案例
              </h3>
              <p className="text-gray-600">
                请尝试选择其他行业分类
              </p>
            </div>
          )}

          {/* Statistics */}
          <div className="mt-16 grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-700">成功案例</div>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-700">行业客户</div>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-700">客户满意度</div>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">20+</div>
              <div className="text-gray-700">行业经验</div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 p-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">您的需求，我们的解决方案</h3>
                <p className="mb-6">
                  无论您面临什么样的技术挑战，我们都有专业团队为您提供定制化的橡胶制品解决方案。
                  从需求分析到产品交付，全程为您保驾护航。
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span>免费技术咨询</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span>样品测试服务</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span>快速响应机制</span>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <a
                  href="/contact"
                  className="inline-flex items-center bg-white text-primary-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  咨询解决方案
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}