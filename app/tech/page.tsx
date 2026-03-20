import { FileText, Download, HelpCircle, BookOpen, Code, Settings } from 'lucide-react';

export default function TechCenterPage() {
  const techDocuments = [
    {
      id: 1,
      title: '橡胶制品技术规格手册',
      description: '详细的产品技术参数、性能指标和使用说明',
      category: '产品文档',
      fileSize: '2.4 MB',
      downloads: 128,
      icon: <FileText className="h-6 w-6" />,
    },
    {
      id: 2,
      title: '材料选择指南',
      description: '不同应用场景下的材料选择建议和性能对比',
      category: '应用指南',
      fileSize: '1.8 MB',
      downloads: 96,
      icon: <BookOpen className="h-6 w-6" />,
    },
    {
      id: 3,
      title: '安装与维护手册',
      description: '产品的安装步骤、维护保养和故障排除',
      category: '操作手册',
      fileSize: '3.2 MB',
      downloads: 87,
      icon: <Settings className="h-6 w-6" />,
    },
    {
      id: 4,
      title: 'API接口文档',
      description: '技术集成接口说明和开发指南',
      category: '开发文档',
      fileSize: '1.5 MB',
      downloads: 42,
      icon: <Code className="h-6 w-6" />,
    },
  ];

  const faqs = [
    {
      question: '如何选择合适的橡胶材料？',
      answer: '根据应用环境（温度、压力、介质）、使用寿命要求和成本预算综合考虑。我们提供免费的技术咨询帮助您选择最合适的材料。',
    },
    {
      question: '产品的使用寿命是多久？',
      answer: '标准产品的设计使用寿命为5-8年，具体取决于使用条件和维护保养情况。特殊定制产品可达10年以上。',
    },
    {
      question: '支持定制化生产吗？',
      answer: '是的，我们支持完全定制化生产。提供从材料选择、模具设计到批量生产的全流程服务。',
    },
    {
      question: '交货周期是多久？',
      answer: '标准产品库存充足，3-5个工作日内发货。定制产品根据复杂程度，通常需要2-4周的生产周期。',
    },
    {
      question: '如何获取技术支持？',
      answer: '可通过在线客服、技术热线（400-xxx-xxxx）或邮件（tech@jhxl.cc）获取7x24小时技术支持。',
    },
  ];

  const downloadCategories = [
    { name: '产品文档', count: 12 },
    { name: '技术标准', count: 8 },
    { name: '应用案例', count: 15 },
    { name: '测试报告', count: 6 },
    { name: '认证证书', count: 4 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 技术中心英雄区域 */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">技术中心</h1>
            <p className="text-xl text-blue-100 mb-8">
              专业的技术文档、下载资源和常见问题解答，助力您的项目成功
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                <Download className="inline-block mr-2 h-5 w-5" />
                立即下载技术手册
              </button>
              <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition">
                <HelpCircle className="inline-block mr-2 h-5 w-5" />
                咨询技术问题
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 主要内容区域 */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：技术文档下载 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">技术文档下载</h2>
                <div className="text-sm text-gray-500">
                  共 {techDocuments.length} 个文档 • 总下载 {techDocuments.reduce((sum, doc) => sum + doc.downloads, 0)} 次
                </div>
              </div>
              
              <div className="space-y-4">
                {techDocuments.map((doc) => (
                  <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="text-blue-600 mt-1">{doc.icon}</div>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
                              {doc.category}
                            </span>
                            <span className="text-sm text-gray-500">{doc.fileSize}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-800 mb-1">{doc.title}</h3>
                          <p className="text-gray-600 mb-2">{doc.description}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <Download className="h-4 w-4 mr-1" />
                            <span>{doc.downloads} 次下载</span>
                          </div>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        下载
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 常见问题解答 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">常见问题解答</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <HelpCircle className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{faq.question}</h3>
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧：分类和资源 */}
          <div className="space-y-8">
            {/* 文档分类 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">文档分类</h3>
              <div className="space-y-3">
                {downloadCategories.map((category) => (
                  <div key={category.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                    <span className="font-medium text-gray-700">{category.name}</span>
                    <span className="bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full">
                      {category.count} 个文档
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 快速链接 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">快速链接</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-gray-700">技术白皮书</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-gray-700">行业标准</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition">
                  <Settings className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-gray-700">安装视频</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition">
                  <Code className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-gray-700">开发工具包</span>
                </a>
              </div>
            </div>

            {/* 技术支持 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">技术支持</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 mb-2">遇到技术问题？我们的工程师团队随时为您提供帮助</p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-700 w-24">技术热线：</span>
                      <span className="text-blue-600 font-semibold">400-123-4567</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-700 w-24">技术支持：</span>
                      <span className="text-blue-600">tech@jhxl.cc</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-700 w-24">服务时间：</span>
                      <span className="text-gray-600">7×24小时</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                  在线技术咨询
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}