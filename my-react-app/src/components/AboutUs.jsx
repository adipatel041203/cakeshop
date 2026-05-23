import React from 'react';

const AboutUs = () => {
  // Styles matching header color scheme
  const styles = {
    container: {
      minHeight: '100vh',
      background: '#FFF9F4',
      fontFamily: "'Playfair Display', serif",
      padding: '40px 20px',
    },
    aboutUsContainer: {
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '40px 20px',
      textAlign: 'center'
    },
    aboutUsHeader: {
      marginBottom: '50px'
    },
    title: {
      fontSize: '3rem',
      fontFamily: "'Playfair Display', serif",
      fontWeight: '400',
      marginBottom: '20px',
      color: '#3E2723',
      textAlign: 'center'
    },
    subtitle: {
      fontSize: '1.3rem',
      lineHeight: '1.6',
      maxWidth: '700px',
      margin: '0 auto 40px',
      color: '#8D6E63',
      textAlign: 'center'
    },
    aboutUsImageContainer: {
      border: '2px solid #8D6E63',
      padding: '15px',
      marginBottom: '50px',
      background: '#FFFFFF',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      maxWidth: '800px',
      margin: '0 auto 50px'
    },
    aboutUsImage: {
      display: 'block',
      maxWidth: '100%',
      height: 'auto',
      borderRadius: '8px'
    },
    aboutUsContent: {
      textAlign: 'left',
      maxWidth: '800px',
      margin: '0 auto'
    },
    aboutUsSection: {
      marginBottom: '40px',
      background: '#FFFFFF',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      border: '1px solid rgba(141, 110, 99, 0.1)'
    },
    sectionTitle: {
      fontSize: '2rem',
      fontFamily: "'Playfair Display', serif",
      fontWeight: '600',
      marginBottom: '15px',
      color: '#3E2723',
      borderBottom: '2px solid #8D6E63',
      paddingBottom: '10px'
    },
    sectionText: {
      fontSize: '1.1rem',
      lineHeight: '1.7',
      color: '#8D6E63',
      margin: '0'
    },
    teamSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '30px',
      marginTop: '40px'
    },
    teamMember: {
      background: '#FFFFFF',
      padding: '25px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      border: '1px solid rgba(141, 110, 99, 0.1)',
      textAlign: 'center'
    },
    teamImage: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      margin: '0 auto 15px',
      background: '#FFF9F4',
      border: '3px solid #8D6E63',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3rem',
      color: '#8D6E63'
    },
    teamName: {
      fontSize: '1.3rem',
      fontWeight: '600',
      color: '#3E2723',
      margin: '0 0 5px 0'
    },
    teamRole: {
      fontSize: '1rem',
      color: '#8D6E63',
      margin: '0 0 10px 0',
      fontStyle: 'italic'
    },
    valuesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginTop: '20px'
    },
    valueItem: {
      textAlign: 'center',
      padding: '20px'
    },
    valueIcon: {
      fontSize: '2.5rem',
      color: '#8D6E63',
      marginBottom: '15px'
    },
    valueTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#3E2723',
      margin: '0 0 10px 0'
    },
    valueDescription: {
      fontSize: '1rem',
      color: '#8D6E63',
      lineHeight: '1.5',
      margin: '0'
    },
    contactInfo: {
      background: 'linear-gradient(135deg, #FFF9F4 0%, #FBEEE6 100%)',
      padding: '30px',
      borderRadius: '12px',
      textAlign: 'center',
      marginTop: '40px'
    },
    contactTitle: {
      fontSize: '1.8rem',
      color: '#3E2723',
      marginBottom: '20px'
    },
    contactDetails: {
      fontSize: '1.1rem',
      color: '#8D6E63',
      lineHeight: '1.8'
    }
  };

  // Add hover effects
  const styleRules = `
    .about-us-section:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    .team-member:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
      transition: all 0.3s ease;
    }
    
    .value-item:hover .value-icon {
      transform: scale(1.1);
      transition: all 0.3s ease;
    }
    
    @media (max-width: 768px) {
      .team-section {
        grid-template-columns: 1fr;
      }
      
      .values-grid {
        grid-template-columns: 1fr;
      }
      
      .about-us-container {
        padding: 20px 15px;
      }
    }
  `;

  // Inject styles
  const styleElement = document.createElement('style');
  styleElement.textContent = styleRules;
  document.head.appendChild(styleElement);

  return (
    <div style={styles.container}>
      <div style={styles.aboutUsContainer}>
        {/* Header Section */}
        <div style={styles.aboutUsHeader}>
          <h1 style={styles.title}>About Wishk & Wish</h1>
          <p style={styles.subtitle}>
            Crafting sweet memories and delicious moments since 2024. 
            We believe every celebration deserves a beautiful, custom-made cake.
          </p>
        </div>

        {/* Main Image */}
        <div style={styles.aboutUsImageContainer}>
          <div style={{
            background: '#FFF9F4',
            padding: '40px',
            borderRadius: '8px',
            textAlign: 'center',
            color: '#8D6E63',
            fontSize: '1.2rem'
          }}>
            🎂 Our Cake Artistry 🎂
          </div>
        </div>

        {/* Our Story Section */}
        <div style={styles.aboutUsContent}>
          <div style={styles.aboutUsSection} className="about-us-section">
            <h2 style={styles.sectionTitle}>Our Story</h2>
            <p style={styles.sectionText}>
              Wishk & Wish was born from a passion for creating beautiful, delicious cakes 
              that make every celebration special. What started as a small home bakery has 
              grown into a beloved local business, thanks to our commitment to quality, 
              creativity, and customer satisfaction.
            </p>
            <p style={styles.sectionText}>
              We believe that a cake is more than just a dessert - it's the centerpiece of 
              your celebration, a work of art, and a sweet memory in the making. That's why 
              we pour our hearts into every cake we create.
            </p>
          </div>

          {/* Our Mission Section */}
          <div style={styles.aboutUsSection} className="about-us-section">
            <h2 style={styles.sectionTitle}>Our Mission</h2>
            <p style={styles.sectionText}>
              To create exceptional custom cakes that not only taste incredible but also 
              capture the essence of your special occasion. We're committed to using the 
              finest ingredients, innovative designs, and personalized service to make 
              your cake experience unforgettable.
            </p>
          </div>

          {/* Our Values Section */}
          <div style={styles.aboutUsSection} className="about-us-section">
            <h2 style={styles.sectionTitle}>Our Values</h2>
            <div style={styles.valuesGrid} className="values-grid">
              <div style={styles.valueItem} className="value-item">
                <div style={styles.valueIcon}>🌟</div>
                <h3 style={styles.valueTitle}>Quality</h3>
                <p style={styles.valueDescription}>Premium ingredients and meticulous craftsmanship in every cake</p>
              </div>
              <div style={styles.valueItem} className="value-item">
                <div style={styles.valueIcon}>🎨</div>
                <h3 style={styles.valueTitle}>Creativity</h3>
                <p style={styles.valueDescription}>Unique designs tailored to your vision and occasion</p>
              </div>
              <div style={styles.valueItem} className="value-item">
                <div style={styles.valueIcon}>❤️</div>
                <h3 style={styles.valueTitle}>Passion</h3>
                <p style={styles.valueDescription}>Baking with love and attention to every detail</p>
              </div>
              <div style={styles.valueItem} className="value-item">
                <div style={styles.valueIcon}>🤝</div>
                <h3 style={styles.valueTitle}>Service</h3>
                <p style={styles.valueDescription}>Personalized experience from consultation to delivery</p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div style={styles.aboutUsSection} className="about-us-section">
            <h2 style={styles.sectionTitle}>Meet Our Team</h2>
            <div style={styles.teamSection} className="team-section">
              <div style={styles.teamMember} className="team-member">
                <div style={styles.teamImage}>👩‍🍳</div>
                <h3 style={styles.teamName}>Aditya Patel</h3>
                <p style={styles.teamRole}>Head Baker & Founder</p>
                <p style={styles.sectionText}>Passionate about creating edible art that brings joy to celebrations</p>
              </div>
              <div style={styles.teamMember} className="team-member">
                <div style={styles.teamImage}>👨‍🎨</div>
                <h3 style={styles.teamName}>Creative Team</h3>
                <p style={styles.teamRole}>Cake Artists</p>
                <p style={styles.sectionText}>Talented artists specializing in custom designs and decorations</p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div style={styles.contactInfo}>
            <h3 style={styles.contactTitle}>Get in Touch</h3>
            <div style={styles.contactDetails}>
              <p>📍 Gujarat, India</p>
              <p>📧 work4aditya12@gmail.com</p>
              <p>📞 +91 9054506138</p>
              <p>🕒 Available for consultations and orders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;