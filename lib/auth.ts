import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

// Vercel部署使用的模拟用户数据
const demoUsers = [
  {
    id: '1',
    email: 'admin@daichao.com',
    name: '管理员',
    role: 'ADMIN'
  },
  {
    id: '2',
    email: 'editor@daichao.com',
    name: '内容编辑',
    role: 'EDITOR'
  },
  {
    id: '3',
    email: 'viewer@daichao.com',
    name: '查看者',
    role: 'VIEWER'
  }
]

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: '邮箱', type: 'email', placeholder: 'admin@daichao.com' },
        password: { label: '密码', type: 'password', placeholder: 'demo123' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // 查找用户
        const user = demoUsers.find(u => u.email === credentials.email)
        
        if (!user) {
          return null
        }

        // 演示环境密码验证
        if (credentials.password === 'demo123') {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          }
        }

        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string
        session.user.id = token.id as string
      }
      return session
    }
  },
  pages: {
    signIn: '/admin/login/',
    signOut: '/',
    error: '/admin/login/',
    newUser: undefined
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30天
  },
  secret: process.env.NEXTAUTH_SECRET || 'fallback-secret-for-demo',
  debug: process.env.NODE_ENV === 'development'
}