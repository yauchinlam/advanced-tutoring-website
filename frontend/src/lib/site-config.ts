// Public, build-time configuration. Never put secrets in this module.
export interface SiteConfig {
  businessName: string;
  publicName: string;
  email: string;
  phone: string;
  copyrightYear: string;
  socialLinks: Record<string, string>;
}

export const siteConfig = {
  businessName: 'Elite Lambda Tutoring',
  publicName: 'Yauchin M. Lam',
  email: 'support@elitelambdatutoring.com',
  phone: '',
  copyrightYear: '2026',
  socialLinks: {
    linkedin: '',
    instagram: '',
    facebook: '',
    twitter: '',
    whatsapp: '',
    youtube: '',
  },
} satisfies SiteConfig;
