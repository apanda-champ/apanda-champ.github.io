/**
 * Research and work history shown in the timeline on the home page.
 * Entries are rendered in the order written here (newest first within each group).
 */
export interface ExperienceEntry {
  title: string;
  org: string;
  orgUrl?: string;
  /** Short, human-readable period, e.g. "Apr 2026 — Present". Rendered in monospace. */
  period: string;
  location?: string;
  /** Supervisor or faculty advisor line. */
  advisor?: { label: string; name: string; url?: string };
  /** One-sentence overview, shown instead of the bullets in the compact two-column layout. */
  brief?: string;
  bullets: string[];
  /** Ids of entries in the `projects` collection to link from this role. */
  projects?: string[];
}

export const research: ExperienceEntry[] = [
  {
    title: 'Junior Research Fellow',
    brief:
      'Robot-learning research on interactive imitation learning (RIPPLE, OAI), demonstration curation and repair (CHORUS, DemoGLUE) and spatial reasoning for VLMs (RelTok), with policies deployed on Franka and AgileX Nero arms and Jackal and Ranger Mini bases.',
    org: 'HiRo Lab, Indian Institute of Science (IISc) Bangalore',
    orgUrl: 'https://hiro.cps.iisc.ac.in/',
    period: 'Apr 2026 — Present',
    location: 'Bengaluru, India',
    advisor: {
      label: 'Supervisor',
      name: 'Prof. Ravi Prakash',
      url: 'https://hiro.cps.iisc.ac.in/people/drraviprakash/',
    },
    bullets: [
      'Developing and deploying interactive imitation learning algorithms (Predictive Preference Learning, Behavior Cloning, DAgger variants) on autonomous mobile robots and quadruped platforms.',
      'RIPPLE: an interactive imitation learning algorithm that applies Contrastive Preference Optimization to extract maximum learning signal from minimal expert supervision, outperforming all preference-learning baselines on five benchmarks — MetaDrive (72%), RoboSuite Wipe (87%), Crazyflie (85%), AgileX Cobot-S (88%) and Clearpath Jackal (90%).',
      'CHORUS: an offline data curation framework that repairs demonstrations per action coordinate via leave-one-demonstration-out consensus, requiring no quality labels.',
      'DemoGLUE: repairs suboptimal stretches of multi-operator demonstrations by regenerating them with a diffusion decoder and rendering matching wrist views from a Gaussian splat of the scene; its flagged-step deletion lifts Diffusion Policy success on robomimic Transport from 52.0% to 63.7%, and repair lifts Can from 72.9% to 80.0%.',
      'RelTok (spatio-relational reasoning paper): a relational token encoder giving a frozen VLM cross-view spatial reasoning via geometry, appearance and pose tokens; it raises Qwen3-VL-8B from chance to 70.6% on MindCube, matching a fully fine-tuned model, and as a navigator\'s decision module it reaches 4 of 5 goals on sign-dependent CARLA routes, against 2 of 5 for WildOS.',
      'OAI: an operator-aware inversion method that treats a human correction as evidence rather than an exact target, cutting median target error from 0.074 to 0.0048 and raising success from 0.81 to 0.93.',
      'VAAHAN: contributing to autonomous navigation in unstructured, map-less and GPS-denied environments, where an AMR and a quadruped reach payload-delivery goals using only on-board sensing.',
      'Architecting low-latency Python / CAN-bus teleoperation control loops for dual-arm leader-follower manipulators, with dynamic gripper tracking and motor state management.',
      'Deployed policies on Franka and AgileX Nero arms and Jackal and Ranger Mini bases — covering teleoperation rigs, multi-operator data collection and onboard inference.',
    ],
    projects: ['ripple', 'chorus', 'reltok', 'oai', 'interactive-imitation-learning-teleoperation'],
  },
  {
    title: 'Final Year Thesis — Flapping Motion using Electroactive Polymer Actuators',
    brief:
      'Fabricated unimorph and bimorph dielectric elastomer actuators for flapping motion, and validated strain-energy and beam-bending models of them with laser Doppler vibrometry.',
    org: 'Indian Institute of Technology (IIT) Roorkee',
    period: 'Sep 2024 — May 2025',
    location: 'Roorkee, India',
    advisor: { label: 'Supervisor', name: 'Prof. M.M. Joglekar' },
    bullets: [
      'Established a standard fabrication procedure for unimorph and bimorph Dielectric Elastomer Actuators.',
      'Developed strain energy and beam bending models to capture the kinematics and dynamics of the actuator.',
      'Validated the theoretical models using a voltage amplifier and modulator for actuation and a Laser Doppler Vibrometer (LDV) to capture actuator displacement.',
    ],
  },
  {
    title: 'Electric Race Car with Independent Four-Wheel Control',
    brief:
      'Pacejka tyre modelling, traction control and a four-wheel torque-vectoring controller that cut lap time by 3 seconds in IPG CarMaker.',
    org: 'IIT Roorkee Motorsports (IITRMS)',
    orgUrl: 'https://motorsports.iitr.ac.in/',
    period: 'Feb 2023 — Nov 2023',
    location: 'Roorkee, India',
    advisor: { label: 'Supervisor', name: 'Prof. Pramod Agarwal' },
    bullets: [
      'Modelled tyre behaviour using the Pacejka formulation to relate slip ratio to longitudinal and lateral force generation.',
      'Implemented traction control to limit wheel slip and maintain grip under aggressive acceleration.',
      'Designed a yaw-rate (torque vectoring) controller that derives the required yaw moment from the yaw moment diagram and distributes torque independently across all four wheels.',
      'Achieved a 3-second reduction in lap time with the torque vectoring algorithm in IPG CarMaker.',
    ],
  },
];

export const work: ExperienceEntry[] = [
  {
    title: 'Mechanical Design Engineer Intern',
    brief:
      'Designed a sunflower-inspired solar tracker, with a 12% lighter panel through topology optimization, and an SMA pin-puller hold-down and release mechanism for a 6U CubeSat.',
    org: 'DeployNXT Pvt. Ltd.',
    period: 'Oct 2025 — Jan 2026',
    bullets: [
      'Designed and structurally optimized a multi-axis, sunflower-inspired biomimetic solar tracker, cutting panel mass by 12% via topology optimization while maximizing energy absorption efficiency.',
      'Designed an SMA pin-puller HDRM — a smart-material hold-down and release actuator — for a 6U CubeSat, with failure mode analysis of its mechanical release path and heating circuit.',
      'Owned both assignments end-to-end in the core R&D division at the mechanical–electrical–control interface, turning system requirements into design, simulation and validated integration.',
    ],
    projects: ['deploynxt-solar-tracker-sma-pin-puller'],
  },
  {
    title: 'Summer Intern',
    brief:
      'Developed a CAN-based cooling-system control algorithm in Embedded C on an NXP board, and ran heat-generation calculations for the Power Distribution Box.',
    org: 'TATA Motors',
    period: 'May 2024 — Jul 2024',
    bullets: [
      'Developed a CAN-based cooling system control algorithm in Embedded C on an NXP evaluation board.',
      'Performed heat generation calculations for the vehicle’s Power Distribution Box to inform its thermal design.',
    ],
  },
  {
    title: 'Graduate Engineer Trainee',
    brief:
      'Maintenance scheduling and predictive maintenance of pumps, compressors, turbines and cooling fans.',
    org: 'Reliance Industries Limited',
    period: 'Aug 2025 — Dec 2025',
    bullets: [
      'Responsible for maintenance scheduling and predictive maintenance of industrial machinery such as pumps, compressors, turbines and cooling fans.',
    ],
  },
];

/** Technical experience outside research and employment (the resume's "Technical Experience" section). */
export const technical: ExperienceEntry[] = [
  {
    title: 'Founder, Autonomous Division & Senior Powertrain / Braking Engineer',
    org: 'IIT Roorkee Motorsports (IITRMS)',
    orgUrl: 'https://motorsports.iitr.ac.in/',
    period: 'May 2022 — Apr 2025',
    location: 'Roorkee, India',
    advisor: { label: 'Faculty Advisor', name: 'Prof. Pramod Agarwal' },
    bullets: [
      'IITRMS is the official Formula Student team of IIT Roorkee, building formula-style electric racecars.',
      'Founded the Autonomous Division, building the driverless programme from scratch by defining its technical roadmap, recruiting the founding cohort and securing its budget.',
      'Led the Powertrain & Braking team of 15+ members, owning the design and fabrication of both sub-systems for Formula Bharat 2024 in Coimbatore, India.',
      'Mentored the design and manufacture of sprockets, driveshafts and brake discs, and the selection of brake callipers, cells and motors for RMSE ’23 and RMSE ’24.',
      'Directed the research and development of the Torque Vectoring algorithm, improving cornering response and overall vehicle stability.',
      'Represented India at Formula Student UK 2023, held at Silverstone, UK.',
      'Delivered lectures to the team on vehicle dynamics and control, battery pack sizing, torque vectoring and general racecar engineering.',
    ],
  },
];
