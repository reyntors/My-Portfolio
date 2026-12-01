
import React from 'react';
import './education.css';
import { motion } from 'framer-motion';

const Education = () => {
  return (
    <section id="education" className="educationSection">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <span className="sectionSubtitle">ACADEMIC BACKGROUND</span>
        <h2 className="educationTitle">Education & Achievements</h2>

        <div className="educationCard">
          <span className="educationYear">2019 – 2023</span>
          <h3>Bachelor of Science in Computer Science</h3>
          <h4>Caraga State University – Main Campus</h4>
          <p>Ampayon, Butuan City, Philippines</p>
        </div>

        <div className="educationCard">
          <span className="educationYear">RESEARCH & PUBLICATION</span>
          <h3>Land Classification Plugin for QGIS Using Pix2Pix</h3>
          <p>
            Research project published in ISPRS Annals of the
            Photogrammetry, Remote Sensing and Spatial
            Information Sciences.
          </p>
          <a
            href="https://isprs-annals.copernicus.org/articles/X-5-2024/33/2024/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit ISPRS Annals
          </a>
        </div>

        <div className="educationCard">
          <span className="educationYear">AWARDS & ACHIEVEMENTS</span>
          <ul>
            <li>Best in Thesis Paper – CISCON 2023</li>
            <li>President's Lister – SY 2022</li>
            <li>3rd Place – Infographics Design Contest</li>
          </ul>
        </div>

        <div className="educationCard">
          <span className="educationYear">TECHNICAL CERTIFICATIONS</span>
          <ul>
            <li>Photovoltaic System Installation – NC II (2019)</li>
            <li>Computer Systems Servicing – NC II (2018–2019)</li>
            <li>Shielded Metal Arc Welding – NC II (2017)</li>
            <li>Visual Graphic Design – NC III (2016)</li>
          </ul>
        </div>

      </motion.div>

    </section>
  );
};

export default Education;
