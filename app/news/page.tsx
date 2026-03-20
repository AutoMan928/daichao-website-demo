import { Calendar, User, Tag, ChevronRight, ExternalLink, Newspaper, TrendingUp, Award } from 'lucide-react';

export default function NewsPage() {
  const newsArticles = [
    {
      id: 1,
      title: '聚华兴联荣获"2025年度橡胶制品创新企业"称号',
      excerpt: '在近日举行的中国橡胶工业协会年度评选中，北京聚华兴联科技有限公司凭借在特种橡胶制品领域的技术创新和市场表现，荣获"2025年度橡胶制品创新企业"称号。',
      category: '公司新闻',
      date: '2026-03-10',
      author: '市场部',
      readTime: '3分钟',
      featured: true,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop',
    },
    {
      id: 2,
      title: '新型耐高温橡胶材料研发成功，性能提升40%',
      excerpt: '公司研发团队成功开发出新一代耐高温橡胶材料，在300°C高温环境下仍能保持优异的物理性能，相比传统材料性能提升40%。',
      category: '技术突破',
      date: '2026-03-05',
      author: '研发中心',
      readTime: '5分钟',
      featured: true,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w-800&auto=format&fit=crop',
    },
    {
      id: 3,
      title: '与德国汽车制造商达成战略合作',
      excerpt: '北京聚华兴联与德国知名汽车制造商签署战略合作协议，将为对方提供高端汽车密封件和减震部件，标志着公司产品正式进入欧洲高端市场。',
      category: '合作动态',
      date: '2026-02-28',
      author: '国际业务部',
      readTime: '4分钟',
      featured: false,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop',
    },
    {
      id: 4,
      title: '橡胶制品行业发展趋势分析报告发布',
      excerpt: '公司市场研究团队发布《2026-2030年橡胶制品行业发展趋势分析报告》，深入分析行业技术发展方向和市场机遇。',
      category: '行业资讯',
      date: '2026-02-20',
      author: '市场研究部',
      readTime: '8分钟',
      featured: false,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop',
    },
    {
      id: 5,
      title: '新生产基地正式投产，年产能提升至5000吨',
      excerpt: '位于河北的新生产基地正式投产，采用全自动化生产线和智能仓储系统，年产能提升至5000吨，可满足国内外市场需求。',
      category: '产能扩张',
      date: '2026-02-15',
      author: '生产管理部',
      readTime: '4分钟',
      featured: false,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop',
    },
    {
      id: 6,
      title: '环保型橡胶材料通过欧盟REACH认证',
      excerpt: '公司自主研发的环保型橡胶材料成功通过欧盟REACH认证，产品符合欧洲最严格的环保标准，为进入欧洲市场奠定基础。',
      category: '认证荣誉',
      date: '2026-02-10',
      author: '质量认证部',
      readTime: '3分钟',
      featured: false,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop',
    },
  ];

  const newsCategories = [
    { name: '全部新闻', count: 24, active: true },
    { name: '公司新闻', count: 8 },
    { name: '技术突破', count: 6 },
    { name: '合作动态', count: 4 },
    { name: '行业资讯', count: 3 },
    { name: '产能扩张', count: 2 },
    { name: '认证荣誉', count: 1 },
  ];

  const featuredNews = newsArticles.filter(article => article.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 新闻中心英雄区域 */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-3 mb-4">
              <Newspaper className="h-8 w-8" />
              <span className="text-xl font-semibold">新闻动态</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">掌握行业动态，洞察发展先机</h1>
            <p className="text-xl text-gray-300 mb-8">
              关注聚华兴联最新动态、技术突破和行业资讯，与我们一起推动橡胶制品行业创新发展
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center">
                <TrendingUp className="mr-2 h-5 w-5" />
                订阅行业报告
              </button>
              <button className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition flex items-center">
                <ExternalLink className="mr-2 h-5 w-5" />
                媒体合作
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 主要内容区域 */}
      <main className="container mx-auto px-4 py-12">
        {/* 特色新闻 */}
        {featuredNews.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">特色新闻</h2>
              <div className="flex items-center text-blue-600 font-medium">
                <Award className="h-5 w-5 mr-2" />
                精选推荐
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredNews.map((article) => (
                <div key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                  <div className="h-48 bg-gradient-to-r from-blue-500 to-blue-700 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Newspaper className="h-16 w-16 text-white opacity-20" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
                        {article.category}
                      </span>
                      <span className="text-sm text-gray-500">{article.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{article.title}</h3>
                    <p className="text-gray-600 mb-4">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {article.date}
                        </div>
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {article.author}
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                        阅读全文
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 左侧：新闻分类 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">新闻分类</h3>
              <div className="space-y-2">
                {newsCategories.map((category) => (
                  <button
                    key={category.name}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition ${
                      category.active
                        ? 'bg-blue-50 text-blue-600'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 mr-3" />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <span className="bg-gray-100 text-gray-600 text-sm font-medium px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* 月度归档 */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">月度归档</h4>
                <div className="space-y-2">
                  {['2026-03', '2026-02', '2026-01', '2025-12', '2025-11'].map((month) => (
                    <a
                      key={month}
                      href="#"
                      className="flex items-center justify-between p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                    >
                      <span>{month}</span>
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* 订阅提醒 */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">订阅新闻</h4>
                <p className="text-sm text-gray-600 mb-4">
                  订阅我们的新闻动态，第一时间获取最新资讯
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="请输入您的邮箱"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                    订阅
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：新闻列表 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">最新新闻</h2>
                <div className="text-sm text-gray-500">
                  共 {newsArticles.length} 篇文章 • 最近更新：{newsArticles[0].date}
                </div>
              </div>

              <div className="space-y-6">
                {newsArticles.map((article) => (
                  <div key={article.id} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-48 h-32 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                        <Newspaper className="h-12 w-12 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                              {article.category}
                            </span>
                            <span className="text-sm text-gray-500">{article.date}</span>
                          </div>
                          {article.featured && (
                            <span className="inline-flex items-center px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                              <Award className="h-3 w-3 mr-1" />
                              推荐
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 mb-4">{article.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <User className="h-4 w-4 mr-1" />
                              {article.author}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {article.readTime}
                            </div>
                          </div>
                          <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                            阅读全文
                            <ChevronRight className="h-4 w-4 ml-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 分页 */}
              <div className="mt-8 flex justify-center">
                <nav className="flex items-center space-x-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                    上一页
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">
                    1
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                    2
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                    3
                  </button>
                  <span className="px-2 text-gray-500">...</span>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                    10
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                    下一页
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}