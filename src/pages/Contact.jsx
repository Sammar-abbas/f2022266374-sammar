import React from 'react';
import Navbar from '../components/Navbar';
import CompanyAddress from '../components/CompanyAddress';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

function Contact() {
  return (
    <>
      <nav className="navbar bg-dark">
        <div className="container">
          <h1 className="logo lg-heading text-light">WT</h1>
          <ul className="nav-items">
            <li className="nav-item"><a href="/">Home</a></li>
            <li className="nav-item"><a href="/about">About</a></li>
            <li className="nav-item"><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </nav>
      <section className="contact-form">
        <div className="container">
          <div className="form-wrapper">
            <CompanyAddress />
            <ContactForm />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Contact;
