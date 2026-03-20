'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, Mail } from 'lucide-react'

const navigation = [
  { name: '首页', href: '/' },
  { name: '产品中心', href: '/products' },
  { name: '应用案例', href: '/cases' },
  { name: '技术中心', href: '/tech' },
  { name: '新闻动态', href: '/news' },
  { name: '联系我们', href: '/contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm relative z-40">
      <nav className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-primary-700">
              聚华兴联
            </Link>
            <span className="ml-1 text-xs text-gray-500 hidden sm:block">
              橡胶制品
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors whitespace-nowrap text-sm px-3 py-2"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="flex items-center text-gray-600">
              <Phone className="h-3 w-3 mr-1" />
              <span className="text-xs">010-12345678</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Mail className="h-3 w-3 mr-1" />
              <span className="text-xs">info@jhxl.cc</span>
            </div>
            <Link
              href="/contact"
              className="btn-primary text-xs py-1 px-3"
            >
              询价
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4">
            <div className="space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <div className="flex items-center text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>010-12345678</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>info@jhxl.cc</span>
                </div>
                <Link
                  href="/contact"
                  className="btn-primary block text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  在线询价
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}