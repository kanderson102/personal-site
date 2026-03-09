import { defineThemeConfig } from '@utils/defineThemeConfig'
import previewImage from '@assets/img/social-preview-image.png'
import logoImage from '@assets/img/logo.svg'

export default defineThemeConfig({
  name: 'Kyle Anderson',
  id: 'kyle-anderson-personal-site',
  logo: logoImage,
  seo: {
    title: 'Kyle Anderson - Digital Garden',
    description:
      'The personal website and digital garden of Kyle Anderson, exploring mindfulness, system design, and regenerative futures.',
    author: 'Kyle Anderson',
    image: previewImage,
  },
  colors: {
    primary: '#d648ff',
    secondary: '#00d1b7',
    neutral: '#b9bec4',
    outline: '#ff4500',
  },
  navigation: {
    darkmode: true,
    items: [
      {
        type: 'link',
        label: 'Home',
        href: '/',
      },
      {
        type: 'link',
        label: 'About',
        href: '/about',
      },
      {
        type: 'link',
        label: 'Now',
        href: '/now',
      },
      {
        type: 'link',
        label: 'Digital Garden',
        href: '/blog',
      },
      {
        type: 'dropdown',
        label: 'More',
        items: [
          {
            label: 'Impossible List',
            href: '/impossible-list'
          },
          {
            label: 'Portfolio (Projects)',
            href: '/portfolio'
          },
          {
            label: 'Contact',
            href: '/contact'
          }
        ]
      }
    ],
  },
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kyle-anderson-64157121/',
      icon: 'lucide:linkedin',
    },
    {
      label: 'GitHub',
      href: '#',
      icon: 'lucide:github',
    },
    {
      label: 'Twitter',
      href: '#',
      icon: 'lucide:twitter',
    },
  ],
})
