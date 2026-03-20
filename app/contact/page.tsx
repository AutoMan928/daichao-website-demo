import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare, Users } from 'lucide-react';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: '公司地址',
      details: [
        '北京市经济技术开发区科创十街18号',
        '聚华兴联科技大厦',
        '邮编：100176',
      ],
      description: '交通便利，距离地铁亦庄线荣昌东街站步行10分钟',
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: '联系电话',
      details: [
        '总机：010-8888 8888',
        '销售热线：400-123-4567',
        '技术支持：400-765-4321',
        '传真：010-8888 8889',
      ],
      description: '工作日 8:30-17:30，技术支持7×24小时',
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: '电子邮箱',
      details: [
        '商务合作：business@jhxl.cc',
        '技术支持：tech@jhxl.cc',
        '人力资源：hr@jhxl.cc',
        '采购咨询：purchase@jhxl.cc',
      ],
      description: '我们会在24小时内回复您的邮件',
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: '工作时间',
      details: [
        '周一至周五：8:30 - 17:30',
        '午休时间：12:00 - 13:00',
        '周六：9:00 - 12:00（预约制）',
        '周日及法定节假日：休息',
      ],
      description: '紧急技术支持提供7×24小时服务',
    },
  ];

  const departments = [
    {
      name: '销售部',
      contact: '张经理',
      phone: '138-0013-8000',
      email: 'sales@jhxl.cc',
      responsibility: '产品咨询、报价、订单处理',
    },
    {
      name: '技术部',
      contact: '王工程师',
      phone: '138-0013-8001',
      email: 'tech@jhxl.cc',
      responsibility: '技术咨询、方案设计、售后服务',
    },
    {
      name: '采购部',
      contact: '李经理',
      phone: '138-0013-8002',
      email: 'purchase@jhxl.cc',
      responsibility: '供应商合作、原材料采购',
    },
    {
      name: '人力资源部',
      contact: '刘主管',
      phone: '138-0013-8003',
      email: 'hr@jhxl.cc',
      responsibility: '人才招聘、员工关系、培训发展',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 联系页面英雄区域 */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">联系我们</h1>
            <p className="text-xl text-green-100 mb-8">
              专业团队随时为您服务，无论您有任何问题或需求，我们都将竭诚为您提供帮助
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                立即致电
              </button>
              <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                在线咨询
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 主要内容区域 */}
      <main className="container mx-auto px-4 py-12">
        {/* 联系信息卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-green-600 mb-4">{info.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{info.title}</h3>
              <div className="space-y-2 mb-4">
                {info.details.map((detail, i) => (
                  <p key={i} className="text-gray-700">{detail}</p>
                ))}
              </div>
              <p className="text-sm text-gray-500">{info.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：联系表单 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Send className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-800">发送消息</h2>
              </div>
              <p className="text-gray-600 mb-8">
                请填写以下表单，我们的专业团队将在24小时内与您联系。带 * 的字段为必填项。
              </p>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      姓名 *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      公司名称
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="请输入公司名称"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      联系电话 *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="请输入联系电话"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      电子邮箱 *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="请输入电子邮箱"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    咨询类型 *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">请选择咨询类型</option>
                    <option value="product">产品咨询</option>
                    <option value="technical">技术咨询</option>
                    <option value="quotation">报价咨询</option>
                    <option value="cooperation">合作咨询</option>
                    <option value="after-sales">售后服务</option>
                    <option value="other">其他</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    详细内容 *
                  </label>
                  <textarea
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="请详细描述您的需求或问题..."
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="privacy"
                    required
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label htmlFor="privacy" className="ml-2 text-sm text-gray-600">
                    我已阅读并同意 <a href="#" className="text-green-600 hover:underline">隐私政策</a> 和 <a href="#" className="text-green-600 hover:underline">服务条款</a>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center"
                >
                  <Send className="mr-2 h-5 w-5" />
                  发送消息
                </button>
              </form>
            </div>
          </div>

          {/* 右侧：部门联系和地图 */}
          <div className="space-y-8">
            {/* 部门联系方式 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-6">
                <Users className="h-8 w-8 text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">部门联系方式</h3>
              </div>
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition">
                    <h4 className="font-bold text-gray-800 mb-2">{dept.name}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <span className="text-gray-500 w-16">联系人：</span>
                        <span className="font-medium">{dept.contact}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 w-16">电话：</span>
                        <span className="font-medium">{dept.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 w-16">邮箱：</span>
                        <span className="text-green-600">{dept.email}</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-gray-500 w-16 flex-shrink-0">职责：</span>
                        <span className="text-gray-600">{dept.responsibility}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 服务承诺 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">服务承诺</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">快速响应</h4>
                    <p className="text-sm text-gray-600">工作日2小时内响应，紧急情况30分钟内响应</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">专业解答</h4>
                    <p className="text-sm text-gray-600">由专业工程师提供准确、详细的技术解答</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mt=1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">全程跟踪</h4>
                    <p className="text-sm text-gray-600">从咨询到售后，全程专人跟踪服务</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">满意保障</h4>
                    <p className="text-sm text-gray-600">提供满意的解决方案，确保问题彻底解决</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 地图占位 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">公司位置</h3>
              <div className="h-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">地图位置展示</p>
                  <p className="text-sm text-gray-500">北京市经济技术开发区科创十街18号</p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <button className="text-green-600 hover:text-green-800 font-medium">
                  查看详细路线
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}