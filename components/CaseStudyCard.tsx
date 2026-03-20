'use client'

import { ChevronDown, Building, Check, Users } from 'lucide-react'

interface CaseStudyCardProps {
  caseItem: {
    id: string
    title: string
    industry: string
    client: string
    challenge: string
    solution: string
    results: string[]
    products: string[]
  }
  expanded: boolean
  onToggle: () => void
}

export default function CaseStudyCard({ caseItem, expanded, onToggle }: CaseStudyCardProps) {
  const getIndustryColor = (industry: string) => {
    switch (industry) {
      case '汽车行业':
        return 'bg-blue-100 text-blue-800'
      case '医疗器械':
        return 'bg-green-100 text-green-800'
      case '电子电器':
        return 'bg-purple-100 text-purple-800'
      case '工业设备':
        return 'bg-orange-100 text-orange-800'
      case '建筑建材':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Card Header */}
      <div className="p-6 border-b">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getIndustryColor(caseItem.industry)}`}>
              {caseItem.industry}
            </span>
            <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">
              {caseItem.title}
            </h3>
          </div>
          <button
            onClick={onToggle}
            className="p-2 text-gray-500 hover:text-gray-700"
          >
            <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>
        
        {/* Client Info */}
        <div className="flex items-center text-gray-600">
          <Users className="h-4 w-4 mr-2" />
          <span className="text-sm">客户: {caseItem.client}</span>
        </div>
      </div>

      {/* Card Body - Collapsed View */}
      {!expanded && (
        <div className="p-6">
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">挑战</h4>
            <p className="text-gray-600 text-sm line-clamp-2">{caseItem.challenge}</p>
          </div>
          
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-2">应用产品</h4>
            <div className="flex flex-wrap gap-2">
              {caseItem.products.slice(0, 3).map((product, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                >
                  {product}
                </span>
              ))}
              {caseItem.products.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                  +{caseItem.products.length - 3}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <button
              onClick={onToggle}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              查看详情
            </button>
            <div className="text-sm text-gray-500">
              {caseItem.results.length} 项成果
            </div>
          </div>
        </div>
      )}

      {/* Card Body - Expanded View */}
      {expanded && (
        <div className="p-6">
          {/* Challenge */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">挑战</h4>
            <div className="p-4 bg-red-50 rounded-lg">
              <p className="text-gray-700">{caseItem.challenge}</p>
            </div>
          </div>

          {/* Solution */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">解决方案</h4>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-gray-700">{caseItem.solution}</p>
            </div>
          </div>

          {/* Results */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">成果展示</h4>
            <div className="space-y-3">
              {caseItem.results.map((result, idx) => (
                <div key={idx} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Products */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">应用产品</h4>
            <div className="flex flex-wrap gap-2">
              {caseItem.products.map((product, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm"
                >
                  {product}
                </span>
              ))}
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-2">项目亮点</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                <span>定制化解决方案</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                <span>专业技术支持</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                <span>快速响应交付</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t">
            <button
              onClick={onToggle}
              className="text-gray-600 hover:text-gray-900 text-sm"
            >
              收起详情
            </button>
            <div className="flex items-center space-x-3">
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                下载案例PDF
              </button>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                类似需求咨询
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}