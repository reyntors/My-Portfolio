
import React from 'react';
import './experience.css';
import { motion } from 'framer-motion';

const experiences = [
  {
    position: 'Drive Test Engineer',
    company: 'Yutel Construction Development Inc.',
    project: 'ZTE Globe Project – Visayas Area',
    period: 'May 2026 – November 2026',
    details: [
      'Conducted LTE/5G drive testing and collected network performance KPIs.',
      'Performed Pre-SSV, Post-SSV, CQT, BFT, pre-cluster and post-cluster testing.',
      'Monitored RSRP, RSRQ, SINR, PCI, throughput and handover performance.',
      'Performed site verification, sector validation and antenna-related retesting.',
      'Prepared technical reports and coordinated findings with project engineers.'
    ],
    tools: 'T-Phone, WNG, GPS'
  },
  {
    position: 'Drive Test Engineer',
    company: 'COMIT Telecom Philippines Inc.',
    project: 'ZTE Globe Project – Visayas Area',
    period: 'February 2026 – May 2026',
    details: [
      'Conducted LTE/5G drive testing to assess network coverage and signal quality.',
      'Collected and monitored RSRP, RSRQ, SINR and throughput KPIs.',
      'Reviewed drive test logs to identify dropped calls and network abnormalities.',
      'Performed site verification, sector validation and equipment troubleshooting.'
    ],
    tools: 'T-Phone, WNG'
  },
  {
    position: 'Graphic Artist / IT Support',
    company: 'Miyags Signtech Services',
    project: 'Davao City',
    period: 'January 2024 – January 2026',
    details: [
      'Designed signage, marketing materials and branding assets.',
      'Handled hardware, software, network and internet troubleshooting.',
      'Developed and maintained the company website.',
      'Operated large-format printing and print-and-cut equipment.'
    ],
    tools: 'Photoshop, CorelDRAW, Illustrator, SketchUp'
  },
  {
    position: 'Back-End Developer',
    company: 'Freelance Projects',
    project: 'Software Development',
    period: '2023',
    details: [
      'Developed server-side application logic and RESTful APIs.',
      'Integrated MongoDB databases with backend applications.',
      'Debugged application issues and improved backend functionality.'
    ],
    tools: 'Node.js, Express.js, MongoDB'
  },
  {
    position: 'On-the-Job Trainee',
    company: 'Regional Communications and Electronics Unit 13',
    project: 'RCEU13 – Butuan City',
    period: 'June 2022 – August 2022',
    details: [
      'Completed 222 hours of IT-related training.',
      'Assisted with computer hardware, networking and IT systems.',
      'Supported a QR code-based visitor logging system.',
      'Assisted in computer assembly, network setup and graphic design.'
    ],
    tools: 'Computer Hardware, Networking, IT Support'
  }
];

const Experience = () => {
  return (
    <section id="experience" className="experienceSection">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <span className="sectionSubtitle">MY CAREER JOURNEY</span>
        <h2 className="experienceTitle">
          Professional Experience
        </h2>
        <p className="experienceDesc">
          My professional journey across software development,
          information technology, and telecommunications.
        </p>
      </motion.div>

      <div className="experienceTimeline">
        {experiences.map((job, index) => (
          <motion.div
            className="experienceCard"
            key={`${job.company}-${job.position}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="experienceHeader">
              <div>
                <h3>{job.position}</h3>
                <h4>{job.company}</h4>
                <span className="experienceProject">
                  {job.project}
                </span>
              </div>

              <span className="experienceDate">
                {job.period}
              </span>
            </div>

            <ul>
              {job.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>

            <div className="experienceTools">
              <strong>Tools & Technologies:</strong> {job.tools}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Experience;
