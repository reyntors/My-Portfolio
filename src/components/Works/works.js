
import React from 'react';
import './works.css';
import { motion } from 'framer-motion';

import Portfolio1 from '../../assets/MiyagsWebsite.jpg';
import Portfolio2 from '../../assets/RandJWebsite.jpg';
import Portfolio3 from '../../assets/travelKo.jpg';
import Portfolio4 from '../../assets/research.jpg';


const solwerImages = require.context(
  "../../assets/images/solwerapp",
  false,
  /\.(png|jpe?g|webp)$/i
);

const solwerScreenshots = solwerImages
  .keys()
  .sort()
  .map(solwerImages);

const projects = [
  {
    title: 'Land Classification Plugin for QGIS',
    category: 'Research & GIS Development',
    description:
      'A QGIS plugin developed for land classification using a Pix2Pix/U-Net-based image processing approach. This project was completed as my Computer Science thesis.',
    technologies: [
      'Python',
      'PyQGIS',
      'PyQt',
      'QGIS',
      'Deep Learning'
    ],
    type: 'image',
    image: Portfolio4,
    demo: 'https://isprs-annals.copernicus.org/articles/X-5-2024/33/2024/'
  },
  {
    title: 'Solwer Solar Quotation App',
    category: 'Mobile Application Development',
    description:
      'A solar quotation management application designed to organize product information and generate professional quotation documents.',
    technologies: [
      'React Native',
      'Expo',
      'JavaScript',
      'Appwrite',
      'PDF Generation'
    ],
    type: 'solwer',
    images: solwerScreenshots,
    github: 'https://github.com/reyntors/solwer-quotation-app'
  },


{
  title: 'Travel-Ko',
  category: 'UI/UX Design & Frontend Development',
  description:
    'Designed the user interface and user experience in Figma, then transformed the design into a functional React.js website. This project demonstrates my ability to translate design concepts into interactive web interfaces.',
  technologies: [
    'Figma',
    'React.js',
    'JavaScript',
    'CSS'
  ],
  type: 'image',
  image: Portfolio3,
  demo: 'https://travel-ko.netlify.app/'
},

  {
    title: 'Miyags Signtech Services Website',
    category: 'Web Development',
    description:
      'A company website developed to establish an online presence and showcase signage, printing services, and business information.',
    technologies: [
      'Wix',
      'Photoshop',
      'CorelDRAW',
      
    ],
    type: 'image',
    image: Portfolio1,
    demo: 'https://miyagssigntechservices.com'
  },
  {
    title: 'R&J Land Development System',
    category: 'Full-stack Development',
    description:
      'A real estate management application with property information, lot management, payment tracking, and document generation features.',
    technologies: [
      'Vue.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT'
    ],
    type: 'image',
    image: Portfolio2,
    demo: 'https://r-j-land-developement-corp.web.app/home'
  }
];


const ProjectVisual = ({ project }) => {
  if (project.images?.length > 0) {
    return (
      <div className="projectGallery">
        {project.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${project.title} screenshot ${index + 1}`}
            className="projectGalleryImage"
          />
        ))}
      </div>
    );
  }

  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="projectImage"
      />
    );
  }

  return (
    <div className={`projectPlaceholder ${project.type}`}>
      <span>{project.visualLabel}</span>
      <h3>{project.title}</h3>
    </div>
  );
};


const Works = () => {
  return (
    <section id="works" className="worksSection">

      <motion.div
        className="worksHeading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="sectionSubtitle">WHAT I'VE BUILT</span>

        <h2 className="worksTitle">Featured Projects</h2>

        <p className="worksDesc">
          A collection of academic research, software applications,
          and web development projects demonstrating my technical
          experience and problem-solving capabilities.
        </p>
      </motion.div>

      <div className="projectsGrid">

       

        {projects.map((project, index) => (
          <motion.article
            className="projectCard"
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >

            <div className="projectVisual">
              <ProjectVisual project={project} />
            </div>

            <div className="projectContent">

              <span className="projectCategory">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="projectTechnologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="projectLinks">

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.type === 'research' && (
                  <span className="projectStatus">
                    Published Research
                  </span>
                )}

              </div>

            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
};

export default Works;
