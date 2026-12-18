/**
 * Static identity, links and local asset paths.
 * All assets live in the original `data/` folder and are served from `/data/...`.
 */
export const SITE = {
  name: 'Adrian Havis Yandisa',
  role: 'Full-Stack Developer',
  email: 'adrnhvis@gmail.com',
  themeKey: 'adrian-theme',
  langKey: 'adrian-lang',
  defaultLang: 'id',
  photo: {
    src: '/data/foto/Yan.PNG',
    width: 1080,
    height: 1920,
  },
  logo: '/data/logo/adrian-logo.svg',
  socials: [
    {
      key: 'github',
      label: 'GitHub',
      handle: '@adrnhvis',
      url: 'https://github.com/adrnhvis',
    },
    {
      key: 'instagram',
      label: 'Instagram',
      handle: '@adrnhvis',
      url: 'https://instagram.com/adrnhvis',
    },
    {
      key: 'youtube',
      label: 'YouTube',
      handle: '@adrnhvis',
      url: 'https://youtube.com/@adrnhvis',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/adrnhvis',
      url: 'https://www.linkedin.com/in/adrnhvis',
    },
  ],
  sections: [
    'home',
    'about',
    'stack',
    'projects',
    'experience',
    'certificates',
    'contact',
  ],
}

export const PROJECT_REPO = 'https://github.com/adrnhvis/duitku'
