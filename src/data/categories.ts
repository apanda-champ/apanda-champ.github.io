/** Category values for the `projects` collection and the filter on /projects. */
export const PROJECT_CATEGORIES = [
  'Robotics & RL',
  'Control Theory',
  'Mechatronics',
  'CFD & Simulation',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
