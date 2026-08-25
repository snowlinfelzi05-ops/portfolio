function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-content">
        <p className="section-subtitle">Get In Touch</p>
        <h2 className="section-title">Let's Work Together</h2>
        <p className="section-description">
          Have a project, opportunity or idea? Feel free to get in touch with me.
        </p>

        <div className="contact-box">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-intro">I'm always open to discussing web development projects and new opportunities.</p>
            <a href="mailto:snowlinfelzi05@gmail.com">📧 snowlinfelzi05@gmail.com</a>
            <a href="tel:+918438357504">📱 +91 84383 57504</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">⌘ GitHub Profile</a>
          </div>

          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message" rows="6"></textarea>
            <button type="submit">Send Message →</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
