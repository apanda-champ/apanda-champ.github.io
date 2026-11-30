/**
 * Site-wide identity and links. Edit this file to change the hero text,
 * profile links or navigation. Everything here is rendered publicly.
 */
export const site = {
  name: 'Ahan Panda',
  tagline: 'Junior Research Fellow at IISc Bangalore | B.Tech in Mechanical Engineering, IIT Roorkee',
  summary:
    'Researcher and engineer working at the intersection of robot learning, interactive imitation learning, and mechatronic hardware. Currently developing interactive imitation learning algorithms for autonomous legged and wheeled platforms in unstructured, GPS-denied environments.',
  interests: ['Field Robotics', 'Robot Learning', 'Multi-agent systems'],
  description:
    'Ahan Panda — Junior Research Fellow at HiRo Lab, IISc Bangalore. Robot learning, interactive imitation learning, field robotics and mechatronics.',
  location: 'Bengaluru, India',
  affiliation: { name: 'HiRo Lab, IISc Bangalore', url: 'https://hiro.cps.iisc.ac.in/' },

  links: {
    cv: '/cv.pdf',
    github: 'https://github.com/apanda-champ',
    linkedin: 'https://www.linkedin.com/in/ahan-panda-54a895242/',
    email: 'ahanpanda@iisc.ac.in',
    // TODO(ahan): replace with your own Google Scholar profile URL, e.g.
    // 'https://scholar.google.com/citations?user=XXXXXXXXXXXX'. Until then the
    // link opens the Google Scholar home page.
    scholar: 'https://scholar.google.com/',
  },

  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Publications', href: '/publications' },
    { label: 'Notes', href: '/notes' },
  ],
} as const;

export type Site = typeof site;
