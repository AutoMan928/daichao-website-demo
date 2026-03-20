'use client'

import { useState } from 'react'
import { Filter, Search, Grid, List, ChevronDown } from 'lucide-react'
import ProductCard from '@/components/ProductCard'

const categories = [
  { id: 'all', name: '全部产品' },
  { id: 'silicone', name: '硅胶件' },
  { id: 'fluoro', name: '氟胶件' },
  { id: 'rubber', name: '橡胶制品' },
  { id: 'lighting', name: '灯具配件' },
  { id: 'sealing', name: '门窗密封条' },
]

const materials = [
  { id: 'all', name: '全部材料' },
  { id: 'silicone', name: '硅橡胶' },
  { id: 'fluoro', name: '氟橡胶' },
  { id: 'nbr', name: '丁腈橡胶' },
  { id: 'epdm', name: '三元乙丙橡胶' },
  { id: 'natural', name: '天然橡胶' },
]

const applications = [
  { id: 'all', name: '全部应用' },
  { id: 'automotive', name: '汽车行业' },
  { id: 'electronics', name: '电子电器' },
  { id: 'medical', name: '医疗器械' },
  { id: 'construction', name: '建筑建材' },
  { id: 'industrial', name: '工业设备' },
]

// 模拟产品数据
const mockProducts = [
  {
    id: '1',
    name: '硅胶密封圈',
    category: '硅胶件',
    material: '硅橡胶',
    description: '耐高温、耐老化，适用于食品和医疗行业',
    applications: ['食品机械', '医疗器械', '电子电器'],
    specifications: {
      hardness: '50-80 Shore A',
      temperatureRange: '-60°C to 250°C',
      tensileStrength: '≥ 8 MPa',
    },
    features: ['食品级认证', '耐高温', '环保无毒'],
  },
  {
    id: '2',
    name: '氟胶O型圈',
    category: '氟胶件',
    material: '氟橡胶',
    description: '耐油、耐化学腐蚀，适用于汽车和化工行业',
    applications: ['汽车配件', '化工设备', '石油机械'],
    specifications: {
      hardness: '70-90 Shore A',
      temperatureRange: '-20°C to 200°C',
      tensileStrength: '≥ 10 MPa',
    },
    features: ['耐油性好', '化学稳定性高', '耐高温'],
  },
  {
    id: '3',
    name: '橡胶减震垫',
    category: '橡胶制品',
    material: '天然橡胶',
    description: '弹性好、减震效果优异，适用于工业设备',
    applications: ['工业设备', '建筑机械', '运动器材'],
    specifications: {
      hardness: '40-70 Shore A',
      temperatureRange: '-40°C to 80°C',
      tensileStrength: '≥ 15 MPa',
    },
    features: ['减震效果好', '耐磨性强', '安装方便'],
  },
  {
    id: '4',
    name: 'LED灯密封条',
    category: '灯具配件',
    material: '硅橡胶',
    description: '耐候性好、绝缘性能优异，适用于室内外照明',
    applications: ['室内照明', '户外灯具', '景观照明'],
    specifications: {
      hardness: '60-80 Shore A',
      temperatureRange: '-50°C to 200°C',
      tensileStrength: '≥ 7 MPa',
    },
    features: ['防水防尘', '耐紫外线', '绝缘性好'],
  },
  {
    id: '5',
    name: '门窗密封胶条',
    category: '门窗密封条',
    material: '三元乙丙橡胶',
    description: '密封性能好、耐老化，适用于建筑门窗',
    applications: ['建筑门窗', '汽车密封', '集装箱'],
    specifications: {
      hardness: '50-70 Shore A',
      temperatureRange: '-40°C to 120°C',
      tensileStrength: '≥ 9 MPa',
    },
    features: ['密封性好', '耐老化', '安装简便'],
  },
  {
    id: '6',
    name: '汽车油封',
    category: '氟胶件',
    material: '氟橡胶',
    description: '耐油、耐高温，适用于汽车发动机系统',
    applications: ['汽车发动机', '变速箱', '液压系统'],
    specifications: {
      hardness: '75-85 Shore A',
      temperatureRange: '-30°C to 220°C',
      tensileStrength: '≥ 12 MPa',
    },
    features: ['耐油性优异', '高温稳定性好', '使用寿命长'],
  },
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedMaterial, setSelectedMaterial] = useState('all')
  const [selectedApplication, setSelectedApplication] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)

  // 过滤产品
  const filteredProducts = mockProducts.filter(product => {
    // 分类过滤
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false
    }
    
    // 材料过滤
    if (selectedMaterial !== 'all' && product.material !== selectedMaterial) {
      return false
    }
    
    // 应用过滤
    if (selectedApplication !== 'all' && 
        !product.applications.some(app => app.includes(selectedApplication))) {
      return false
    }
    
    // 搜索过滤
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    
    return true
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-narrow text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">产品中心</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            我们提供多种橡胶制品，满足不同行业的应用需求，
            支持定制化设计和生产。
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="section-padding bg-white border-b">
        <div className="container-narrow">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 w-full lg:w-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索产品名称或描述..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <List className="h-5 w-5" />
              </button>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="h-5 w-5" />
                <span>筛选</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gray-50 rounded-xl">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    产品分类
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`px-3 py-1.5 rounded-full text-sm ${selectedCategory === category.id ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    材料类型
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {materials.map(material => (
                      <button
                        key={material.id}
                        onClick={() => setSelectedMaterial(material.id)}
                        className={`px-3 py-1.5 rounded-full text-sm ${selectedMaterial === material.id ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
                      >
                        {material.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Application Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    应用领域
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {applications.map(app => (
                      <button
                        key={app.id}
                        onClick={() => setSelectedApplication(app.id)}
                        className={`px-3 py-1.5 rounded-full text-sm ${selectedApplication === app.id ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
                      >
                        {app.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(selectedCategory !== 'all' || selectedMaterial !== 'all' || selectedApplication !== 'all') && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">当前筛选:</span>
                      {selectedCategory !== 'all' && (
                        <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-sm">
                          {categories.find(c => c.id === selectedCategory)?.name}
                        </span>
                      )}
                      {selectedMaterial !== 'all' && (
                        <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-sm">
                          {materials.find(m => m.id === selectedMaterial)?.name}
                        </span>
                      )}
                      {selectedApplication !== 'all' && (
                        <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-sm">
                          {applications.find(a => a.id === selectedApplication)?.name}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setSelectedCategory('all')
                        setSelectedMaterial('all')
                        setSelectedApplication('all')
                      }}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      清除筛选
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-narrow">
          {/* Results Info */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                产品列表
              </h2>
              <p className="text-gray-600 mt-1">
                找到 {filteredProducts.length} 个产品
              </p>
            </div>
            <div className="text-sm text-gray-500">
              共 {mockProducts.length} 个产品
            </div>
          </div>

          {/* Products Display */}
          {filteredProducts.length > 0 ? (
            viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode="grid"
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode="list"
                  />
                ))}
              </div>
            )
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                未找到相关产品
              </h3>
              <p className="text-gray-600">
                请尝试调整筛选条件或搜索关键词
              </p>
            </div>
          )}

          {/* Custom Service CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">需要定制产品？</h3>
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
                </ul>
              </div>
              <div className="text-center">
                <a
                  href="/contact"
                  className="inline-flex items-center bg-white text-primary-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  咨询定制方案
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}