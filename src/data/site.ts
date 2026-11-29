// Single source of truth. Set live:true when a page is built; navigation and links update automatically.
export const site = {
  name: 'TRIDE Corporation',
  short: 'TRIDE CORP',
  tagline: 'Building Tomorrow. Powering Innovation. Creating Possibilities.',
  description: 'TRIDE Corporation is a parent corporation with three business arms: advanced technologies, holdings and foundation.',
};
export const pages = [
  { label: 'About', href: '/about', live: true },
  { label: 'Our Business', href: '/business', live: true },
  { label: 'Corporate Responsibility', href: '/responsibility', live: true },
  { label: 'Careers', href: '/careers', live: true },
  { label: 'Contact', href: '/contact', live: true },
];
export const arms = [
  { name: 'TRIDE Advanced Technologies', href: '/advanced-technologies', live: true,
    text: 'Artificial intelligence, cybersecurity, robotics and the Internet of Things, with authorised defence applications.' },
  { name: 'TRIDE Holdings', href: '/holdings', live: true,
    text: 'The financial and investment arm: capital allocation, alternative investments, real estate, venture capital, private equity and strategic holdings.' },
  { name: 'TRIDE Foundation', href: '/foundation', live: true,
    text: 'Education, scholarships, healthcare, humanitarian aid, community development and environmental initiatives.' },
];
