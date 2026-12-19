// Personal Portfolio Configuration
// Customize this file to personalize your portfolio

export const config = {
  // Personal Information
  personal: {
    name: 'Dayeon Yoon',
    title: 'Aerospace Engineering Undergraduate',
    location: 'Irvine, CA',
    //github: 'https://github.com/diane040611',
    linkedin: 'https://linkedin.com/in/diane611',
    //twitter: 'https://twitter.com/yourusername',
    //website: 'https://yourwebsite.com',
  },

  // Hero Section
  hero: {
    name: 'Dayeon Yoon',
    title: 'Aerospace Engineering Undergraduate @ UC Irvine',
    subtitle: '',
    cta: {
      primary: {
        text: 'View My Work',
        link: '/projects',
      },
    },
  },

  // About Section
  about: {
    title: 'About Me',
    description: [
      "Welcome! I'm a senior studying Aerospace Engineering at UC Irvine. I chose this major because I love physics and how it can be used to solve real problems in the world. I've also always been drawn to space and its mystery, and I want to be part of the work that helps us understand what’s beyond Earth. As an engineer, my goal is to build things that make life easier for people—whether that’s here on the ground or someday supporting the systems that help us explore space.",
    ],
    image: '/about/image1.jpg',
    images: [
      '/about/image1.jpg',
      '/about/image2.jpg',
      '/about/image3.jpg',
      '/about/image4.jpg',
    ],
  },

  //Experience Section
  experience: {
    title: 'Experience',
    subtitle: 'My professional and technical journey',
    items: [
      {
        role: 'Mechanisms & Deployable Product Intern',
        company: 'Northrop Grumman',
        skills: ['CATIA', 'Manufacturing'],
        duration: 'May 2026 – Present',
        logo: '/logos/northrop.svg',
        description:
          'Designed battery pack potting and pico-satellite loading fixtures in CATIA and applied GD&T to standardize assembly drawings and process flows, eliminating a potential battery shorting hazard and streamlining assembly of complex deployable mechanisms.',
      },
      {
        role: 'Process Engineering Intern',
        company: 'Tesla',
        skills: ['Manufacturing', 'VHX Keyence', 'SQL', 'JMP'],
        duration: 'Sept. 2025 – May 2026',
        logo: '/logos/tesla.svg',
        description:
          'Managed the 4680 battery terminal assembly line in mass production, using JMP for tool–yield correlation, root-cause identification, and Cpk process capability analyses to increase yield from 76% to 85% while driving toward a target rate of 250 parts per minute.',
      },
      {
        role: 'Mechanical Engineering Intern',
        company: 'Hesse Mechatronics',
        skills: ['Excel', 'VHX Keyence', 'MATLAB', 'Wire Bonding'],
        duration: 'Jan. 2025 – Sept. 2025',
        logo: '/logos/hesse.jpg',
        description:
          'Performed wire bonding on battery packs, executed DOE for wire bonding process parameters, validated using shear and pull tests.',
      },
    ],
  },
  

  // Skills Section
  skills: {
    title: 'Skills',
    subtitle: 'Technologies I work with',
    categories: [
      {
        name: 'Software',
        skills: ['JMP', 'SolidWorks', 'MATLAB', 'CATIA', 'Excel', 'SQL'],
      },
      {
        name: 'Manufacturing',
        skills: ['VHX Keyence', 'Soldering', '3D Printing', 'Laser Cutting', 'CNC', 'Hand Tools', 'GD&T'],
      },
      {
        name: 'Languages',
        skills: ['English', 'Korean'],
      },
    ],
  },

  // Projects Section
  projects: {
    title: 'Featured Projects',
    subtitle: 'Some of my recent work',
    list: [
      {
        title: 'Mars Rover',
        slug: 'project-one',
        description: 'Suspension Lead',
        image: '/marsrover/image1.avif',
        tags: ['SolidWorks'],
        links: {
          //live: 'https://project1.com',
          //github: 'https://github.com/username/project1',
        },
        // ➜ NEW: detailed page content
        details: [
          "The rocker-bogie-inspired suspension system in this project was designed from scratch with custom dimensions, developed using the equation feature in SOLIDWORKS, and based on the chassis dimensions of 300x500x200 mm.", 
          "The rover is capable of dispensing flyers using its robotic arm. The rocker-bogie mechanism, provides six degrees of freedom (DOF) for enhanced terrain adaptability.", 
        ],

        // ➜ NEW: mixed image + text flow for the detailed page
        gallery: [
          {
            type: 'image',
            src: '/marsrover/image1.avif',
            alt: 'Mars rover full CAD assembly',
          },
          {
            type: 'text',
            text: 'The design process began with an initial sketch, where dimensions were imported and controlled using equations to maintain parametric integrity. The front and top views were assigned distinct values, particularly for angles, ensuring adaptability and accuracy. These views were then interconnected using the 3D sketch feature, allowing for a cohesive and well-defined assembly that maintains the desired motion and stability of the suspension system.',
          },
          {
            type: 'image',
            src: '/marsrover/image2.avif',
            alt: 'Rocker-bogie suspension side view',
          },
          {
            type: 'image',
            src: '/marsrover/image3.avif',
            alt: 'Rocker-bogie suspension top view',
          },
          {
            type: 'image',
            src: '/marsrover/image4.avif',
            alt: 'Rocker-bogie suspension 45 degree view',
          },
          {
            type: 'text',
            text: 'It utilizes an in-wheel motor configuration for independent wheel control.',
          },
          {
            type: 'image',
            src: '/marsrover/image5.avif',
            alt: 'Servo mount',
          },
          {
            type: 'image',
            src: '/marsrover/image6.avif',
            alt: 'Motor mount',
          },
          {
            type: 'image',
            src: '/marsrover/image7.avif',
            alt: 'Chassis Bearing',
          },
          {
            type: 'image',
            src: '/marsrover/image8.avif',
            alt: 'Joint Bearing',
          },
          {
            type: 'image',
            src: '/marsrover/image9.avif',
            alt: 'Joint',
          },
        ]
      },
      {
        title: 'UCI CanSat',
        slug: 'project-two',
        description: 'Mechanical Subteam Engineer',
        image: '/cansat/image6.png',
        tags: ['SolidWorks', '3D Printing', 'Wind Tunnel', 'CFD'],
        links: {
          live: 'https://www.cansatuci.com/',
          //github: 'https://github.com/username/project2',
        },

        // ➜ NEW: detailed page content
        details: [
          "Ranked 3rd in the U.S., 9th internationally at the 2025 CanSat Competition among 100+ teams.",
          "Received the Dean’s Choice Award at UCI’s 2025 Annual Design Review, recognized among 200+ engineering projects.",
          "A CanSat is a small-scale satellite equipped with a PCB, GPS, cameras, motors, and a ground communication system.", 
          "It is capable of two-stage deployment (at its maximum and 75% altitude) with a safe autogyro descent.",
          "Designed nose cone, overall payload structure, and electronic enclosures: fabricated using 3D printing.",
          "Presented PDR, CDR, and PFR through out the year. Launched CanSat in Virginia, reaching 700m altitude, at the end of the school year."
        ],

        gallery: [
          {
            type: 'image',
            src: '/cansat/image1.avif',
            alt: 'CanSat Overview',
          },
          {
            type: 'image',
            src: '/cansat/image2.avif',
            alt: 'Layer Explained',
          },
          {
            type: 'image',
            src: '/cansat/image3.avif',
            alt: 'Deployment mechanism',
          },
          {
            type: 'text',
            text: 'Slip ring enclosure.',
          },
          {
            type: 'image',
            src: '/cansat/image4.avif',
            alt: 'Slip ring enclosure',
          },
          {
            type: 'text',
            text: 'Deployment at 75% max altitude mechanism.',
          },
          {
            type: 'image',
            src: '/cansat/image5.avif',
            alt: 'Container Deployment',
          },
          {
            type: 'image',
            src: '/cansat/image7.jpg',
            alt: 'CanSat assembly in the lab',
            portrait: true,
          },
          {
            type: 'image',
            src: '/cansat/image8.jpg',
            alt: 'CanSat in rocket body at launch site',
            portrait: true,
          },
          {
            type: 'image',
            src: '/cansat/image9.jpg',
            alt: 'Rocket on launch pad at CanSat competition',
            portrait: true,
          },
        ]

      },
      {
        title: 'F-35B Lightning II',
        slug: 'project-five',
        description: 'Individual SolidWorks Project',
        image: '/f35/image4.png',
        tags: ['SolidWorks', 'FEA'],
        links: {
          //live: 'https://project3.com',
          //github: 'https://github.com/username/project3',
        },
        // ➜ NEW: detailed page content
        details: [
          "For my individual SolidWorks project, I designed and developed a detailed 3D model of the F-35B Lightning II, primarily using the surfacing tool to capture intricate design features. I applied advanced mate features to set precise rotational limits for 17 parts, including the flaps, vertical stabilizer, and elevator, achieving a kinematic simulation of the F-35B’s movement and functionality. Additionally, I created a gear mate sub-assembly to simulate the 90-degree transformation of the jet engine nozzle, conducting motion analysis to ensure precision and functionality. To optimize the design, I performed finite element analysis (FEA) on the F-35B’s wing to identify areas of maximum stress and evaluate material properties, reducing potential failure risks.",
        ],

        gallery: [
          {
            type: 'image',
            src: '/f35/image4.png',
            alt: 'F-35B CAD model top view',
          },
          {
            type: 'image',
            src: '/f35/image2.png',
            alt: 'F-35B exploded assembly view',
          },
          {
            type: 'image',
            src: '/f35/image5.png',
            alt: 'F-35B control surfaces articulated',
          },
          {
            type: 'image',
            src: '/f35/image1.png',
            alt: 'Engine nozzle gear mate sub-assembly',
          },
          {
            type: 'image',
            src: '/f35/image3.png',
            alt: 'Engine nozzle sub-assembly side view',
          },
          {
            type: 'video',
            src: '/f35/F35B_Lightning_II_Mae52_Final_Project.mp4',
          },
        ]
      },
    ],
  },

  // Contact Section
  contact: {
    title: 'Get In Touch',
    subtitle: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.",
    email: 'your.email@example.com',
    social: {
      github: 'https://github.com/diane040611',
      linkedin: 'https://linkedin.com/in/diane611',
      twitter: 'https://twitter.com/yourusername',
    },
  },
}


