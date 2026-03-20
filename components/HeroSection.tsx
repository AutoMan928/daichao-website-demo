import Link from 'next/link'
import { ChevronRight, Shield, Award, Users, Truck } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-gray-100 overflow-hidden">
      <div className="container-narrow section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800 mb-4">
                专业橡胶制品制造商
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                优质橡胶制品
                <span className="block text-primary-600">定制解决方案</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600">
                北京聚华兴联科技有限公司拥有20年行业经验，专业生产硅胶件、氟胶件、
                橡胶制品、灯具配件、门窗密封条等，为各行业提供高品质橡胶产品。
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center justify-center text-lg px-8 py-3"
              >
                立即询价
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/products"
                className="btn-outline inline-flex items-center justify-center text-lg px-8 py-3"
              >
                查看产品
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Shield className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">20+</div>
                <div className="text-sm text-gray-600">年行业经验</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">成功案例</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">专业团队</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Truck className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">准时交付</div>
              </div>
            </div>
          </div>

          {/* Right Image/Placeholder */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <div className="text-4xl font-bold mb-4">专业制造</div>
                  <div className="text-xl">精密橡胶制品</div>
                  <div className="mt-4 text-lg">满足各种工业需求</div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-300 rounded-full opacity-10"></div>
          </div>
        </div>
      </div>

      {/* Background pattern */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-primary-400 to-transparent"></div>
      </div>
    </section>
  )
}