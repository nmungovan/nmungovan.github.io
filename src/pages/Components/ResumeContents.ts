
// work experiences
export interface WorkExperience {
  name: string
  location: string
  position: string
  startDate: Date
  endDate?: Date
  description?: string
}

const toast: WorkExperience = {
  name: 'Toast, Inc',
  location: 'New York, NY',
  position: 'Software Engineer II, Security Champion',
  startDate: new Date('2026-09-15T12:00:00Z'),
  description: `Full-stack product, platform, and AI agent tooling development for enterprise menu management in Java, Kotlin, and TypeScript.
  Drive legacy deprecation initiatives, moving users to new tools and keeping stakeholders aligned through meetings and documentation.
  Build reusable UI components and shared, efficient config search endpoints.
  Triage bugs, resolve incidents, and serve as DRI on cross-team projects, including multi-region infrastructure rollouts.
  Lead security initiatives within the scrum team and address vulnerabilities across services.
  Mentor and onboard engineers, and build AI-assisted tools and documentation for teams.`
}

const toastSe1: WorkExperience = {
  name: 'Toast, Inc',
  location: 'Boston, MA',
  position: 'Software Engineer I, Security Champion',
  startDate: new Date('2025-01-06T12:00:00Z'),
  endDate: new Date('2026-09-15T12:00:00Z')
}

const khouryTa: WorkExperience = {
  name: 'Khoury College of Computer Sciences',
  location: 'Boston, MA',
  position: 'Teaching Assistant',
  startDate: new Date('2023-08-15T12:00:00Z'),
  endDate: new Date('2024-12-15T12:00:00Z'),
  description: 'Teaching Assistant for Fundamentals of Computer Science I-II (CS2500, CS2510).'
}

const toastCoop: WorkExperience = {
  name: 'Toast, Inc',
  location: 'Boston, MA',
  position: 'Software Engineer Co-op, Security Champion',
  startDate: new Date('2023-01-17T12:00:00Z'),
  endDate: new Date('2023-08-25T12:00:00Z'),
  description: `Employee Cloud, Payroll Product Group
  Contributed to the full-stack development and optimization of one of the most-used customer workflows through designing, implementing, and documenting code in SQL, Kotlin, and TypeScript.
  Improved SQL query cost for external partners by 99.99% using indexes and memory-level validation.
  Led frontend initiatives on implementing workflows, authorization checks, upgrading a legacy webpage, and publishing an RFC on URL parameterization.
  Analyzed beta SPA usage with Splunk, Datadog, and Sentry to determine performance and error rates.
  Leveraged security platforms to remove critical vulnerabilities within microservices.`
}

const nuAqa: WorkExperience = {
  name: 'Northeastern University, CPS',
  location: 'Boston, MA',
  position: 'Data Analytics Support',
  startDate: new Date('2022-08-29T12:00:00Z'),
  endDate: new Date('2022-12-15T12:00:00Z'),
  description: `Compiled, analyzed, and shared data on measures of academic performance in forty degree programs. 
  Conducted cursory research using Tableau to reinforce best practices for academic quality, assessment strategies, and curriculum design.`
}

export const workExperiences: WorkExperience[] = [toast, toastSe1, khouryTa, toastCoop, nuAqa]

// education
export interface Education {
  name: string
  location: string
  coursework?: string[]
  description: string
  degree?: string
  relatedProjects?: string
  position?: string
}

const neu: Education = {
  name: 'Northeastern University',
  location: 'Boston, MA',
  coursework: [
    'Algorithms and Data (CS 3000)',
    'Computer Graphics (CS 4300)',
    'Computer Systems (CS 3650)',
    'Data Management for Business (MISM 3403)',
    'Data Visualization for Business (MISM 3501)',
    'Fundamentals of Digital Design and Computer Organization (EECE 2322)',
    'Fundamentals of Software Engineering (CS 4530)',
    'Introduction to Databases (CS 3200)',
    'Mathematics of Data Models (CS 2810)',
    'Networks and Distributed Systems (CS 3700)',
    'Object-Oriented Design (CS 3500)',
    'Programming in C++ (CS 3520)',
    'Systems Security (CY 3740)',
    'Theory of Computation (CS 3800)'
  ],
  degree: 'BSCS',
  description: 'Graduated magna cum laude with a Bachelor of Science in Computer Science, a concentration in Systems, and a minor in Management Information Systems.'
}

const doherty: Education = {
  name: 'Doherty Memorial High School',
  location: 'Worcester, MA',
  degree: 'Engineering & Technology Academy Certificate',
  description: 'Graduated as valedictorian from the Engineering and Technology Academy at Doherty Memorial High School, a rigorous program with a focus on science, math, and engineering. Completed college-level engineering courses through PLTW to further knowledge of engineering design and related fields.'
}

const mites: Education = {
  name: 'MITES Semester',
  location: 'Remote',
  description: 'Extended Python and electrical engineering knowledge to my final project, an American Sign Language to English translator made from accelerometers. Interviewed Dr. Erica Knowles, assistant professor at Berklee College of Music, wrote, and self-published my article titled "Music and the Numerous Health and Social Benefits."'
}

const qcc: Education = {
  name: 'Quinsigamond Community College',
  location: 'Worcester, MA',
  description: 'Completed four college-level courses through the Early College Worcester dual-enrollment program.'
}

export const educations: Education[] = [neu, doherty, mites, qcc]

// projects
export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectPhoto {
  // path under public/, e.g. '/projects/dinner-party/demo.jpg'
  src: string
  alt: string
}

export interface Project {
  slug: string
  name: string
  startDate: Date
  endDate: Date
  associatedWith: string
  description: string
  position?: string
  tech?: string[]
  links?: ProjectLink[]
  // the first photo is also the cover on the projects page
  photos?: ProjectPhoto[]
}

const progressiveMeshing: Project = {
  slug: 'progressive-meshing',
  tech: ['C/C++', 'OpenGL 4.1'],
  name: 'Progressive Meshing on 3-D Objects',
  startDate: new Date('2024-04-01T12:00:00Z'),
  endDate: new Date('2024-04-30T12:00:00Z'),
  associatedWith: 'Northeastern University',
  description: `Capstone Project for Computer Graphics (CS4300).
  Implemented a progressive meshing algorithm into a self-built application that renders 3-dimensional objects to reduce the number of object faces using C/C++ and OpenGL 4.1.`,
  links: [
    {
      label: 'Demo Video',
      url: 'https://www.youtube.com/watch?v=xHWYfFjGD84'
    }
  ],
  photos: [
    { src: '/projects/progressive-meshing/simplification.gif', alt: 'Animation of the bunny being progressively simplified from a smooth full-detail mesh down to a faceted low-polygon mesh, then back again' },
    { src: '/projects/progressive-meshing/full-detail.jpg', alt: 'Stanford bunny rendered at full detail with smooth Phong shading and a light cube above its head' },
    { src: '/projects/progressive-meshing/simplified.jpg', alt: 'The same bunny after progressive simplification, with clearly visible triangle facets and a few small holes in the mesh' },
    { src: '/projects/progressive-meshing/full-detail-wireframe.jpg', alt: 'Wireframe of the full-detail bunny showing a dense mesh of small triangles' },
    { src: '/projects/progressive-meshing/simplified-wireframe.jpg', alt: 'Wireframe of the simplified bunny showing a much sparser mesh with larger triangles' }
  ]
}

const dinnerParty: Project = {
  slug: 'dinner-party',
  tech: ['Kotlin', 'Dropwizard', 'JetBrains Exposed', 'ChatGPT API'],
  name: 'Dinner Party',
  startDate: new Date('2023-05-01T12:00:00Z'),
  endDate: new Date('2023-05-02T12:00:00Z'),
  associatedWith: 'Toast',
  description: `Toast Internal Hackathon 2023. 
  Led back-end technical designs for an application that coordinates a group’s preferences in restaurants using Toast-provided internal restaurant data and ChatGPT API. Created database schemas and exposed API endpoints using JetBrains Exposed and Dropwizard in Kotlin.`
}

const networkSec: Project = {
  slug: 'network-security',
  tech: ['Aircrack-ng', 'Wireshark', 'Linux', '802.11', 'MAVLink'],
  name: 'Network Security Exploratory Project',
  startDate: new Date('2022-10-01T12:00:00Z'),
  endDate: new Date('2022-11-01T12:00:00Z'),
  associatedWith: 'Northeastern University',
  description: `Culminating project in the Introduction to Computer Science Research Seminar.
  Used network sniffing (Aircrack-ng, Wireshark) in a controlled lab to capture and decode wireless traffic, including telemetry from a drone using a MAVLink dissector.
  Studied 802.11 packet structure and WPA2's EAPOL four-way handshake to understand how data is protected on the internet.`,
  links: [
    {
      label: 'Final Presentation',
      url: 'https://drive.google.com/file/d/1TYBhzM1E_j5ZnDJr5e32gzPcJ-Fcl_iT/view?usp=drivesdk'
    }
  ],
  photos: [
    { src: '/projects/network-security/mavlink-odometry.png', alt: 'Wireshark packet details for a captured drone UDP packet, decoded by the MAVLink dissector into an ODOMETRY payload with position, orientation and velocity fields' }
  ]
}

const jezzball: Project = {
  slug: 'multiplayer-jezzball',
  tech: ['Racket'],
  name: 'Multiplayer JezzBall',
  startDate: new Date('2021-10-01T12:00:00Z'),
  endDate: new Date('2021-11-01T12:00:00Z'),
  associatedWith: 'Northeastern University',
  description: 'Created an "n"-player game of JezzBall in Racket using big-bang and message handlers over a client-server network (to connect remote players) with working game logic for one and multiple players.',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/nmungovan/multiplayer-jezzball-cs2500a'
    }
  ],
  photos: [
    { src: '/projects/multiplayer-jezzball/gameplay.gif', alt: 'Animation of JezzBall gameplay: horizontal and vertical walls grow across the board from each click while red balls bounce around, and a cleared region fills in gray as the percent-cleared counter rises' },
    { src: '/projects/multiplayer-jezzball/gameplay.jpg', alt: 'JezzBall mid-game with two walls built, 29% of the board cleared, and red balls bouncing in the remaining area' },
    { src: '/projects/multiplayer-jezzball/start.jpg', alt: 'JezzBall at the start of a round with an empty board, five red balls, and the wall-direction cursor' }
  ]
}

const aslTranslator: Project = {
  slug: 'asl-translator',
  tech: ['Python', 'Adafruit M4 Metro'],
  name: 'ASL Alphabet to English Translator',
  startDate: new Date('2020-07-01T12:00:00Z'),
  endDate: new Date('2020-08-01T12:00:00Z'),
  associatedWith: 'MITES Semester',
  description: 'Created a physical prototype glove (using Adafruit M4 Metro Board and Python) that analyzes various accelerometer outputs on digits through normalization/dot product comparison and outputs a letter based on those readings against a database of values (HID keyboard).',
  links: [
    {
      label: 'MOSTEC Presentation',
      url: 'https://drive.google.com/file/d/11w-XFdqPV32JNFDv-pei3UZg72PH3D7X/view?usp=drivesdk'
    }
  ],
  photos: [
    { src: '/projects/asl-translator/glove-on-arm.jpg', alt: 'Prototype glove worn on the forearm with the Adafruit Metro board taped to the wrist and accelerometers wired to each finger' }
  ]
}

export const projects: Project[] = [progressiveMeshing, dinnerParty, networkSec, jezzball, aslTranslator]

// skills
export interface SkillGroup {
  label: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', skills: ['Kotlin', 'Java', 'TypeScript', 'SQL', 'Python', 'C/C++', 'Racket'] },
  { label: 'Frontend', skills: ['React'] },
  { label: 'Security', skills: ['Vulnerability remediation', 'Wireshark', 'Aircrack-ng'] },
  { label: 'Observability', skills: ['Splunk', 'Datadog', 'Sentry'] },
  { label: 'Graphics & Hardware', skills: ['OpenGL', 'Adafruit M4 Metro', 'VEX Robotics'] }
]

// interests
export interface Interest {
  title: string
  description: string
}

export const interests: Interest[] = [
  {
    title: 'Software development',
    description: 'I ship full-stack features at Toast in Kotlin, Java, and TypeScript. Reusable UI components, fast search endpoints, and retiring legacy tools.'
  },
  {
    title: 'Cybersecurity',
    description: "I'm a Security Champion at Toast, finding and fixing vulnerabilities across services. In school, I captured and decoded wireless traffic to see how it breaks."
  },
  {
    title: 'Embedded systems',
    description: 'I like code that touches hardware. I built an accelerometer glove that translates ASL in Python and a traffic light running on VEX in C.'
  }
]

// organizations
export interface Organization {
  name: string
  startDate: Date
  endDate?: Date
  position: string
  location: string
  description: string
}

const cup: Organization = {
  name: 'Council for University Programs',
  startDate: new Date('2021-09-01T12:00:00Z'),
  endDate: new Date('2024-12-15T12:00:00Z'),
  position: 'Director of Operations',
  location: 'Boston, MA',
  description: `Volunteered as staff (set-up, load-out, general tasks) for various campus events, including Northeastern's Homecoming, Springfest Festival, and small concerts.
  Ensured events ran smoothly for thousands of students, CUP staff, and performers.`
}

const first: Organization = {
  name: 'Khoury FIRST',
  startDate: new Date('2022-10-01T12:00:00Z'),
  endDate: new Date('2024-12-15T12:00:00Z'),
  position: 'Mentee',
  location: 'Boston, MA',
  description: 'Northeastern University Khoury College of Computer Sciences mentorship program to support first-generation/low-income college students in continuation of education.'
}

const summerBridgeOrg: Organization = {
  name: 'Summer Bridge Scholars',
  startDate: new Date('2022-05-01T12:00:00Z'),
  endDate: new Date('2023-07-01T12:00:00Z'),
  position: 'Peer Mentor',
  location: 'Boston, MA',
  description: 'Facilitated and planned team-building and networking activities with incoming first-year Khoury College of Computer Sciences students to provide insight into the shift to college life and computer science academia.'
}

const sga: Organization = {
  name: 'Student Government Association',
  startDate: new Date('2022-01-01T12:00:00Z'),
  endDate: new Date('2023-09-01T12:00:00Z'),
  position: 'Academic Affairs Committee Member',
  location: 'Boston, MA',
  description: `CCIS/DMSB Representative
  Created and passed a proposal to the Dean of the Northeastern University D'Amore-McKim School of Business to revise and update the outdated course content of the Management Information Systems course MISM2301, effective Fall 2023.`
}

const riseTogether: Organization = {
  name: 'Rise Together Boston',
  startDate: new Date('2021-10-01T12:00:00Z'),
  endDate: new Date('2022-06-01T12:00:00Z'),
  position: 'Peer Advisor',
  location: 'Boston, MA',
  description: 'Led sessions and built connections with students (c/o 2023) from Charlestown High School (Boston, MA) and Charlottesville High School (Charlottesville, VA) to provide insight for college (search/applications/financial aid), careers, and other post-secondary endeavors.'
}

const worcesterCrew: Organization = {
  name: 'Worcester Public High Schools Crew',
  startDate: new Date('2017-09-01T12:00:00Z'),
  endDate: new Date('2021-05-01T12:00:00Z'),
  position: 'Varsity Captain',
  location: 'Worcester, MA',
  description: 'Led and motivated a group of more than thirty rowers, kept a positive attitude and good morale for others, and provided the team with role models through acts of good sportsmanship.'
}

export const organizations: Organization[] = [cup, first, summerBridgeOrg, sga, riseTogether, worcesterCrew]

export type Experience = WorkExperience | Education | Organization
