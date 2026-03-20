export interface Product {
  id: string
  name: string
  category: string
  material: string
  specifications: {
    hardness?: string
    temperatureRange?: string
    tensileStrength?: string
    elongation?: string
    density?: string
    color?: string
  }
  applications: string[]
  features: string[]
  images: string[]
  certifications: string[]
  customOptions?: {
    sizes: string[]
    colors: string[]
    hardnessRange: string[]
  }
  createdAt: Date
  updatedAt: Date
}

export interface Inquiry {
  id: string
  companyName: string
  contactPerson: string
  phone: string
  email: string
  productId?: string
  productName?: string
  requirements: string
  attachments: string[]
  status: 'pending' | 'processing' | 'quoted' | 'closed'
  createdAt: Date
  updatedAt: Date
}

export interface CaseStudy {
  id: string
  title: string
  industry: string
  client: string
  challenge: string
  solution: string
  results: string[]
  images: string[]
  products: string[]
  createdAt: Date
}

export interface News {
  id: string
  title: string
  category: string
  content: string
  excerpt: string
  coverImage: string
  author: string
  publishedAt: Date
  tags: string[]
}

export interface TeamMember {
  id: string
  name: string
  position: string
  department: string
  bio: string
  avatar: string
  expertise: string[]
  experience: number
  email?: string
}

export interface Certification {
  id: string
  name: string
  issuingAuthority: string
  issueDate: Date
  expiryDate?: Date
  certificateNumber: string
  description: string
  image: string
}

export interface ContactInfo {
  address: string
  phone: string
  email: string
  fax?: string
  workingHours: string
  mapUrl?: string
}

export interface SEOData {
  title: string
  description: string
  keywords: string[]
  ogImage?: string
  canonicalUrl?: string
}