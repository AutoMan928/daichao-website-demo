// 临时禁用Prisma以进行静态构建
export const prisma = {
  user: {
    findUnique: async () => null
  }
} as any