'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Check, Download, Eye } from 'lucide-react'

interface ProductCardProps {
  product: {
    id: string
    name: string
    category: string
    material: string
    description: string
    applications: string[]
    specifications: {
      hardness?: string
      temperatureRange?: string
      tensileStrength?: string
    }
    features: string[]
  }
  viewMode: 'grid' | 'list'
}

export default function ProductCard({ product, viewMode }: ProductCardProps) {
  const [expanded, setExpanded] = useState(false)

  if (viewMode === 'grid') {
    return (
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        {/* Card Header */}
        <div className="p-6 border-b">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                  {product.category}
                </span>
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                  {product.material}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {product.name}
              </h3>
            </div>
          </div>
          <p className="text-gray-600 line-clamp-2">{product.description}</p>
        </div>

        {/* Card Body */}
        <div className="p-6">
          {/* Applications */}
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">应用领域</h4>
            <div className="flex flex-wrap gap-2">
              {product.applications.slice(0, 3).map((app, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                >
                  {app}
                </span>
              ))}
              {product.applications.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                  +{product.applications.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Specifications */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-2">技术参数</h4>
            <div className="space-y-1 text-sm text-gray-600">
              {product.specifications.hardness && (
                <div className="flex justify-between">
                  <span>硬度:</span>
                  <span className="font-medium">{product.specifications.hardness}</span>
                </div>
              )}
              {product.specifications.temperatureRange && (
                <div className="flex justify-between">
                  <span>温度范围:</span>
                  <span className="font-medium">{product.specifications.temperatureRange}</span>
                </div>
              )}
              {product.specifications.tensileStrength && (
                <div className="flex justify-between">
                  <span>拉伸强度:</span>
                  <span className="font-medium">{product.specifications.tensileStrength}</span>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-2">产品特点</h4>
            <div className="space-y-2">
              {product.features.slice(0, 3).map((feature, idx) => (
                <div key={idx} className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t">
            <Link
              href={`/products/${product.id}`}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
            >
              查看详情
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
            <div className="flex items-center space-x-3">
              <button
                className="p-2 text-gray-500 hover:text-gray-700"
                title="查看技术文档"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                className="p-2 text-gray-500 hover:text-gray-700"
                title="下载规格书"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // List View
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Left: Basic Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                    {product.category}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {product.material}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
              </div>
            </div>
            
            <p className="text-gray-600 mb-4">{product.description}</p>
            
            {/* Applications */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">应用领域</h4>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Specifications and Actions */}
          <div className="lg:w-1/3">
            {/* Specifications */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">技术参数</h4>
              <div className="space-y-2 text-sm">
                {product.specifications.hardness && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">硬度:</span>
                    <span className="font-medium text-gray-900">{product.specifications.hardness}</span>
                  </div>
                )}
                {product.specifications.temperatureRange && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">温度范围:</span>
                    <span className="font-medium text-gray-900">{product.specifications.temperatureRange}</span>
                  </div>
                )}
                {product.specifications.tensileStrength && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">拉伸强度:</span>
                    <span className="font-medium text-gray-900">{product.specifications.tensileStrength}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Expandable Features */}
            <div className="mb-6">
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center justify-between w-full text-left"
              >
                <h4 className="font-semibold text-gray-900">产品特点</h4>
                <ChevronRight className={`h-4 w-4 transition-transform ${expanded ? 'rotate-90' : ''}`} />
              </button>
              
              {expanded && (
                <div className="mt-3 space-y-2">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <Link
                href={`/products/${product.id}`}
                className="btn-primary text-sm py-2 px-4"
              >
                立即询价
              </Link>
              <div className="flex items-center space-x-2">
                <button
                  className="p-2 text-gray-500 hover:text-gray-700"
                  title="查看技术文档"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  className="p-2 text-gray-500 hover:text-gray-700"
                  title="下载规格书"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}