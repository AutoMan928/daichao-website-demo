'use client'

import { useState } from 'react'
import { Send, Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log('Form submitted:', formData)
    alert('感谢您的咨询！我们会尽快与您联系。')
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      product: '',
      message: '',
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            联系我们
          </h2>
          <p className="text-lg text-gray-600">
            欢迎随时联系我们，获取产品报价、技术咨询或定制方案。
            我们的专业团队将为您提供优质服务。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              在线询价
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    姓名 *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="请输入您的姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    公司名称
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="请输入公司名称"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    电话 *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="请输入联系电话"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱 *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="请输入电子邮箱"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  产品类型
                </label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">请选择产品类型</option>
                  <option value="silicone">硅胶件</option>
                  <option value="fluoro">氟胶件</option>
                  <option value="rubber">橡胶制品</option>
                  <option value="lighting">灯具配件</option>
                  <option value="sealing">门窗密封条</option>
                  <option value="custom">定制产品</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  需求描述 *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="请详细描述您的需求，包括产品规格、数量、用途等信息"
                />
              </div>

              <div className="text-sm text-gray-500">
                <p>我们承诺保护您的隐私，您的信息仅用于业务沟通。</p>
              </div>

              <button
                type="submit"
                className="w-full btn-primary inline-flex items-center justify-center py-3 text-lg"
              >
                提交询价
                <Send className="ml-2 h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                联系方式
              </h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-primary-600 mr-4 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">电话咨询</h4>
                    <p className="text-gray-600 mt-1">010-12345678</p>
                    <p className="text-gray-600">400-888-8888</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-primary-600 mr-4 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">电子邮箱</h4>
                    <p className="text-gray-600 mt-1">info@jhxl.cc</p>
                    <p className="text-gray-600">sales@jhxl.cc</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-primary-600 mr-4 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">公司地址</h4>
                    <p className="text-gray-600 mt-1">
                      北京市经济技术开发区科创十街18号
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-primary-600 mr-4 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">工作时间</h4>
                    <p className="text-gray-600 mt-1">周一至周五 8:30-17:30</p>
                    <p className="text-gray-600">周六 9:00-12:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">快速链接</h3>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="/contact/sample"
                  className="p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center"
                >
                  样品申请
                </a>
                <a
                  href="/tech/faq"
                  className="p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center"
                >
                  常见问题
                </a>
                <a
                  href="/tech/downloads"
                  className="p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center"
                >
                  技术文档
                </a>
                <a
                  href="/about/quality"
                  className="p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-center"
                >
                  质量体系
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}