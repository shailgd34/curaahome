export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export const MARQUEE_PHRASES = [
  "Your Everyday Cooking",
  "Tools You'll Love Using",
  "Real Cooking. Real Tools.",
];

export const FOOTER_CONTACT = {
  email: 'support@curaahome.com',
  phones: ['+91 8655478726', '+91 7948223620'],
  hours: 'Mon–Sun, 10:00 AM – 6:00 PM IST',
  companyName: 'Mojojojo Creators Private Limited',
  address:
    '901-B Block, 9th Floor, Fortune Terraces, New Link Road, Opposite Citi Mall, Andheri West, Mumbai - 400053',
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/curaahome', icon: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/curaahome', icon: 'instagram' },
    { name: 'YouTube', href: 'https://www.youtube.com/@Curaahome', icon: 'youtube' },
  ],
};

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/pages/about-us' },
      { label: 'Shop Now', href: '/collections/all' },
      { label: 'Contact us', href: '/pages/contact-us' },
      { label: 'Blogs', href: '/blogs/news' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Disclaimer Policy', href: '/policies/terms-of-service' },
      { label: 'Cancellation Policy', href: '/policies/cancellation-policy' },
      { label: 'Refund Policy', href: '/policies/refund-policy' },
      { label: 'Privacy Policy', href: '/policies/privacy-policy' },
      { label: 'Delete Your Account', href: '/delete-account' },
      { label: 'Terms of Use', href: '/policies/terms-of-service' },
      { label: 'Return Policy', href: '/policies/refund-policy' },
      { label: 'Shipping Policy', href: '/policies/shipping-policy' },
      { label: 'Warranty Policy', href: '/pages/warranty-policy' },
      { label: 'Extended Warranty Policy', href: '/pages/extended-warranty-policy' },
    ],
  },
  {
    title: 'Other',
    links: [
      { label: 'Warranty Registration', href: '/pages/warranty-registration' },
      { label: 'Extended Warranty', href: '/products/extended-warranty' },
      { label: 'Bulk Order', href: '/pages/bulk-orders' },
      { label: 'International Order', href: '/pages/international-orders' },
      { label: 'User Manuals', href: '/pages/user-manuals' },
    ],
  },
];

export const FOUNDER_INFO = {
  name: 'Sanjyot Keer',
  title: 'Founder, Your Food Lab',
  bio: 'Chef Sanjyot Keer, founder of Your Food Lab and co-founder of Cüraa, is redefining Indian cooking through innovation, storytelling, and chef-first design. Reaching millions worldwide, he inspires confident home cooking while championing Indian cuisine globally, bringing thoughtfully crafted kitchen essentials to over three lakh households across India.',
};
