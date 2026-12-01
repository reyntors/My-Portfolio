
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

import Facebook from '../../assets/facebook.png';
import Twitter from '../../assets/twitter.png';
import Youtube from '../../assets/youtube.png';
import Instagram from '../../assets/instagram.png';

import './contact.css';

const PHONE_NUMBER = '09811045399';
const EMAIL_ADDRESS = 'reyntors2@gmail.com';

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    emailjs
      .sendForm(
        'service_gcqz87p',
        'template_i7cyqet',
        form.current,
        '0p_N2zH_Jazw3Mzec'
      )
      .then(() => {
        setStatus('success');
        form.current.reset();
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('error');
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <section id="contactPage">
      <div id="contact">
        <span className="sectionSubtitle">GET IN TOUCH</span>

        <h1 className="contactPageTitle">Let's Work Together</h1>

        <p className="contactDesc">
          Have a project in mind, a job opportunity, or just want to connect?
          I'd love to hear from you. Feel free to reach out through any of
          the contact details below.
        </p>

        <div className="contactContainer">

          {/* Contact Information */}
          <div className="contactInfo">
            <h2>Contact Information</h2>

            <p className="contactInfoDesc">
              You can contact me directly through phone or email.
              I'll be happy to discuss opportunities and collaborations.
            </p>

            <div className="contactInfoItem">
              <div className="contactIcon">✉</div>
              <div>
                <span>Email Address</span>
                <a href={`mailto:${EMAIL_ADDRESS}`}>
                  {EMAIL_ADDRESS}
                </a>
              </div>
            </div>

            <div className="contactInfoItem">
              <div className="contactIcon">☎</div>
              <div>
                <span>Phone Number</span>
                <a href={`tel:${PHONE_NUMBER}`}>
                  {PHONE_NUMBER}
                </a>
              </div>
            </div>

            <div className="contactSocials">
              <a href="YOUR_FACEBOOK_URL" target="_blank" rel="noreferrer">
                <img src={Facebook} alt="Facebook" />
              </a>

              <a href="YOUR_TWITTER_URL" target="_blank" rel="noreferrer">
                <img src={Twitter} alt="Twitter" />
              </a>

              <a href="YOUR_YOUTUBE_URL" target="_blank" rel="noreferrer">
                <img src={Youtube} alt="YouTube" />
              </a>

              <a href="YOUR_INSTAGRAM_URL" target="_blank" rel="noreferrer">
                <img src={Instagram} alt="Instagram" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="contactForm"
            ref={form}
            onSubmit={sendEmail}
          >
            <h2>Send Me a Message</h2>

            <input
              type="text"
              name="your_name"
              placeholder="Reynard Z. Torculas"
              required
            />

            <input
              type="email"
              name="your_email"
              placeholder="reyntors2@gmail.com"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Tell me about your project or inquiry..."
              required
            />

            {status === 'success' && (
              <p className="formSuccess">
                Your message has been sent successfully!
              </p>
            )}

            {status === 'error' && (
              <p className="formError">
                Something went wrong. Please try again.
              </p>
            )}

            <button
              type="submit"
              className="submitBtn"
              disabled={sending}
            >
              {sending ? 'Sending...' : 'Send Message →'}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
