import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const footerLinks = {
  产品分类: [
    { name: '硅胶件', href: '/products/silicone' },
    { name: '氟胶件', href: '/products/fluoro' },
    { name: '橡胶制品', href: '/products/rubber' },
    { name: '灯具配件', href: '/products/lighting' },
    { name: '门窗密封条', href: '/products/sealing' },
  ],
  公司信息: [
    { name: '关于我们', href: '/about' },
    { name: '生产设备', href: '/about/equipment' },
    { name: '质量体系', href: '/about/quality' },
    { name: '发展历程', href: '/about/history' },
    { name: '团队介绍', href: '/about/team' },
  ],
  技术支持: [
    { name: '材料指南', href: '/tech/materials' },
    { name: '技术文档', href: '/tech/docs' },
    { name: '安装说明', href: '/tech/installation' },
    { name: '常见问题', href: '/tech/faq' },
    { name: '下载中心', href: '/tech/downloads' },
  ],
  联系我们: [
    { name: '在线询价', href: '/contact' },
    { name: '样品申请', href: '/contact/sample' },
    { name: '售后服务', href: '/contact/service' },
    { name: '合作加盟', href: '/contact/cooperation' },
    { name: '人才招聘', href: '/contact/career' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">北京聚华兴联科技有限公司</h3>
            <p className="text-gray-300 mb-6">
              专业从事橡胶制品研发、生产与销售的高新技术企业，拥有20年行业经验，
              为汽车、电子、医疗、建筑等行业提供优质橡胶解决方案。
            </p>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  北京市经济技术开发区科创十街18号
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="text-gray-300">010-12345678</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="text-gray-300">info@jhxl.cc</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="text-gray-300">周一至周五 8:30-17:30</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="min-w-0">
              <h4 className="text-sm font-semibold mb-2 whitespace-nowrap">{category}</h4>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.name} className="truncate">
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-xs truncate block"
                      title={link.name}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h5 className="font-semibold mb-2">认证与资质</h5>
              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <span>ISO9001质量管理体系</span>
                <span>ISO14001环境管理体系</span>
                <span>RoHS认证</span>
                <span>REACH认证</span>
                <span>高新技术企业</span>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              <p>© 2024 北京聚华兴联科技有限公司 版权所有</p>
              <p className="mt-1">京ICP备12345678号</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}