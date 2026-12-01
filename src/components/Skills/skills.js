
import React from 'react';
import './skills.css';
import { motion } from 'framer-motion';

import uiDesign from '../../assets/ui.png';
import frontDev from '../../assets/frontend.png';
import backDev from '../../assets/backend.png';
import Innovative from '../../assets/rocket.png';
import Technical from '../../assets/computer.png';
import Collab from '../../assets/collaboration.png';
import Adapt from '../../assets/adaptibility.png';

const skillCategories = [
  {
    title: 'Software Development',
    description:
      'Building responsive web applications, backend systems, APIs, and database-driven solutions.',
    image: frontDev,
    technologies: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Python',
      'MongoDB',
      'REST API',
      'Appwrite',
      'Expo',
      'React Native'
    ]
  },
  {
    title: 'Telecommunications Engineering',
    description:
      'Performing LTE/5G drive testing, network performance monitoring, site verification, and RF KPI assessment.',
    image: Technical,
    technologies: [
      'LTE / 5G',
      'T-Phone',
      'WNG',
      'RSRP',
      'RSRQ',
      'SINR',
      'PCI',
      'CQT',
      'BFT',
      'Pre-SSV / Post-SSV',
      'Cluster Testing'
    ]
  },
  {
    title: 'IT Support & Networking',
    description:
      'Troubleshooting computer hardware, software, connectivity, and maintaining IT systems.',
    image: backDev,
    technologies: [
      'Hardware Troubleshooting',
      'Software Troubleshooting',
      'Computer Networking',
      'System Maintenance',
      'Windows',
      'Network Configuration'
    ]
  },
  {
    title: 'UI/UX & Graphic Design',
    description:
      'Creating user-friendly interfaces, visual assets, branding materials, and print-ready designs.',
    image: uiDesign,
    technologies: [
      'Figma',
      'Adobe Photoshop',
      'CorelDRAW',
      'Adobe Illustrator',
      'SketchUp',
      'UI Design'
    ]
  }
];

const strengths = [
  {
    title: 'Problem Solving',
    description:
      'Analyzing technical problems and developing practical solutions through logical thinking and troubleshooting.',
    image: Innovative
  },
  {
    title: 'Technical Adaptability',
    description:
      'Working across different technologies, systems, and technical environments while continuously learning.',
    image: Adapt
  },
  {
    title: 'Technical Excellence',
    description:
      'Maintaining quality, accuracy, and reliability in software development and technical operations.',
    image: Technical
  },
  {
    title: 'Team Collaboration',
    description:
      'Coordinating with engineers, developers, and project teams to accomplish technical objectives.',
    image: Collab
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skillsSection">

      <motion.div
        className="skillsHeading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="sectionSubtitle">MY EXPERTISE</span>
        <h2 className="skillTitle">Technical Skills</h2>
        <p className="skillDesc">
          A combination of software development, telecommunications,
          IT support, and creative design skills developed through
          academic projects and professional experience.
        </p>
      </motion.div>

      <div className="skillGrid">
        {skillCategories.map((category, index) => (
          <motion.div
            className="skillCard"
            key={category.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="skillCardHeader">
              <img src={category.image} alt="" />
              <h3>{category.title}</h3>
            </div>

            <p>{category.description}</p>

            <div className="skillTags">
              {category.technologies.map((tech) => (
                <span className="skillTag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="strengthHeading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Professional Strengths</h2>
        <p>
          Qualities and working principles that guide my professional journey.
        </p>
      </motion.div>

      <div className="strengthGrid">
        {strengths.map((item, index) => (
          <motion.div
            className="strengthCard"
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <img src={item.image} alt="" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Skills;
