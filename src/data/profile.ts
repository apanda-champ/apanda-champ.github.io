/** Education, skills matrix and awards shown on the home page. */

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  location: string;
  /** Short metric shown in monospace, e.g. "GPA 8.15 / 10". */
  metric: string;
}

export const education: EducationEntry[] = [
  {
    institution: 'Indian Institute of Technology (IIT) Roorkee',
    degree: 'Bachelor of Technology (B.Tech), Mechanical Engineering',
    period: 'Oct 2021 — May 2025',
    location: 'Uttarakhand, India',
    metric: 'GPA 8.15 / 10',
  },
  {
    institution: 'DAV Public School, Chandrasekharpur',
    degree: 'Higher Secondary School',
    period: 'Apr 2019 — Apr 2021',
    location: 'Bhubaneswar, India',
    metric: '97.6%',
  },
];

export interface SkillGroup {
  group: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    group: 'Robotics & AI',
    items: [
      'Imitation Learning (BC, DAgger, Preference Learning)',
      'ROS / ROS 2',
      'MuJoCo',
      'Isaac Gym',
      'Gazebo',
      'CAN Bus Teleoperation',
    ],
  },
  {
    group: 'Design & Simulation',
    items: [
      'MATLAB / Simulink',
      'Python',
      'C++',
      'Embedded C',
      'SOLIDWORKS',
      'ANSYS Workbench (FEA)',
      'CFD (Finite Volume / Vorticity-Stream)',
      'CAD & GD&T (ASME Y14.5)',
      'Linux (Ubuntu)',
    ],
  },
  {
    group: 'Robot Hardware',
    items: [
      'Franka 7-DOF arms',
      'AgileX Nero 7-DOF arms',
      'AgileX Ranger Mini',
      'Clearpath Jackal',
    ],
  },
  {
    group: 'Fabrication',
    items: [
      '3D printing',
      'Composite manufacturing (resin infusion, wet layup)',
      'Laser cutting',
      'CNC machining',
      '3D carving (Carvey)',
      '3D scanning',
    ],
  },
];

export interface Award {
  year: string;
  text: string;
}

export const awards: Award[] = [
  {
    year: '2025',
    text: 'Winner, MathWorks Modelling Award — Formula Bharat 2025 (also won at Formula Bharat 2023).',
  },
  {
    year: '2024',
    text: '1st rank, Vehicle Engineering Design (VED) event — Formula Bharat 2024.',
  },
  {
    year: '2023',
    text: '3rd among Asian teams — Formula Student UK 2023, Silverstone, UK.',
  },
  {
    year: '2023',
    text: '3rd rank, Concept Goals and Management Report Presentation, and 6th rank, Business Plan Presentation — Formula Bharat 2023.',
  },
  {
    year: '2021',
    text: 'All-India Rank 2,766 in JEE Advanced 2021, among 1.1 million+ candidates.',
  },
];
