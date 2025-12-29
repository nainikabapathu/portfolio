import React from 'react';
import myimage from '../assets/images/image1.jpg';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

const DataAnalystPortfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'Iris-Based Voting System using Hough Transform',
      description: [
        "Built secure iris-voting system using Hough Transform for fraud prevention.",
        "Core pipeline: image preprocessing, iris localization, and authentication.",
        "Published at IEEE ICICCS 2023."
      ],
      technologies: [
        'Python',
        'Image Processing',
        'Hough Transform'
      ],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCDSqv8Yxv4BSBquD0oVbQ2lJC4PrcSwKpbA&s' // (Generic biometrics image)
    },
    {
      id: 2,
      title: 'Used Car Price Prediction Using Machine Learning',
      description: [
        'Built a regression model to predict used car prices from key features.',
        'Preprocessed data and compared model performance.'
      ],
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-Learn',
        'Jupyter Notebook',
        'PyCharm',
        'Windows'
      ],
      image: 'https://i0.wp.com/motogazer.com/wp-content/uploads/2025/02/MotoGazer_Car_Price_2025.jpg?fit=1080%2C540&ssl=1'
    },
    {
      id: 3,
      title: 'Sales Performance & Revenue Optimization Analytics',
      description: 'Built a comprehensive sales analytics solution to evaluate regional and product-level sales performance across retail, e-commerce, and distributor channels.',
      technologies: ['Tableau', 'Python', 'Pandas', 'Plotly'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Automated Data Quality & Validation Framework',
      description: 'Designed and implemented automated data quality checks to ensure consistency and accuracy across large-scale ETL pipelines.',
      technologies: [
        'Python',
        'Pandas',
        'SQL',
        'ETL',
        'Data Validation',
        'Data Quality Assessment',
        'Automation',
        'R'
      ],
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Toxic Comment Detection Using Machine Learning',
      description: 'Developed a machine learning model to accurately detect toxic and abusive comments, improving online content moderation.',
      technologies: [
        'Python', // Programming Language
        'Scikit-learn', 'Pandas', 'NumPy', 'NLTK', // Libraries
        'NLP', 'Text Vectorization (TF-IDF)', 'Supervised Learning', // Techniques
        'Accuracy', 'Precision', 'Recall', 'F1-score' // Evaluation Metrics
      ],
      image: 'https://i.cdn.newsbytesapp.com/images/l69620250715111928.jpeg?tr=w-720'
    },
    {
      id: 6,
      title: 'Promotional Campaign Effectiveness Analysis',
      description: 'Analyzed the effectiveness of promotional campaigns to measure sales uplift and ROI across key urban markets.',
      technologies: ['Python', 'R', 'SQL'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop'
    }
  ];

  const certifications = [
    {
      id: 1,
      name: 'Certified Entry-Level Python Programmer',
      issuer: 'OpenEDG',
      date: '2025',
      credential: '',
      verificationLink: 'https://verify.openedg.org/verify'
    },
    {
      id: 2,
      name: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle',
      date: '2025',
      credential: '',
      verificationLink: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=EA33F0E28C3EB3E47DD4AAA660C14BB4F9A08977318B80767AFE6FE4BDF62DC9'
    },
    {
      id: 3,
      name: 'NPTEL Data Science for Engineers',
      issuer: 'NPTEL',
      date: '2022',
      credential: '',
      verificationLink: 'https://www.linkedin.com/in/naga-nainika-bapathu-649219342/'
    },
    {
      id: 4,
      name: 'Introduction to MS Excel',
      issuer: '',
      date: '2025',
      credential: '',
      verificationLink: 'https://simpli-web.app.link/e/Kx0d4xZluZb'
    },
    {
      id: 5,
      name: 'Power BI for Beginners',
      issuer: '',
      date: '2025',
      credential: '',
      verificationLink: 'https://simpli-web.app.link/e/VtPO5g2luZb'
    }
  ];

  const skills = [
    { name: 'Python', level: 90 },
    { name: 'SQL', level: 95 },
    { name: 'Power BI', level: 88 },
    { name: 'Tableau', level: 85 },
    { name: 'Excel', level: 92 },
    { name: 'R', level: 75 },
    { name: 'Machine Learning', level: 80 },
    { name: 'Statistics', level: 88 }
  ];

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero/Intro Section with Image */}
      <section 
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '100px 0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                  Naga Nainika Bapathu
                </h1>
                <h2 style={{ fontSize: '2rem', fontWeight: '400', marginBottom: '1.5rem', opacity: 0.9 }}>
                  Data Analyst
                </h2>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '2rem', opacity: 0.9 }}>
                  Transforming complex data into actionable insights. Specialized in business intelligence, 
                  predictive analytics, and data visualization. Passionate about uncovering patterns that drive 
                  strategic decision-making.
                </p>
                <div>
                  <Button 
                    variant="light" 
                    size="lg"
                    style={{
                      marginRight: '1rem',
                      borderRadius: '30px',
                      padding: '12px 30px',
                      fontWeight: '600'
                    }}
                    onClick={() => {
                      document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    View Projects
                  </Button>
                  <Button
                    variant="outline-light"
                    size="lg"
                    style={{
                      borderRadius: '30px',
                      padding: '12px 30px',
                      fontWeight: '600'
                    }}
                    onClick={() => {
                      try {
                        const link = document.createElement('a');
                        link.href = '/assets/doc/nainika_resume.pdf';
                        link.download = 'nainika_resume.pdf';
                        link.target = '_blank';
                        link.rel = 'noopener noreferrer';
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      } catch (error) {
                        console.error('Error downloading resume:', error);
                        // Fallback: open in new tab if download fails
                        window.open('/assets/doc/nainika_resume.pdf', '_blank', 'noopener,noreferrer');
                      }
                    }}
                  >
                    Download Resume
                  </Button>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div style={{ textAlign: 'center' }}>
                <img
                  src={myimage}
                  alt="Data Analyst"
                  style={{
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '10px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Skills Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'white' }}>
        <Container>
          <h2 className="text-center mb-5" style={{ fontSize: '2.5rem', fontWeight: '700', color: '#333' }}>
            Technical Skills
          </h2>
          <Row>
            {skills.map((skill, index) => (
              <Col md={6} lg={3} key={index} className="mb-4">
                <Card style={{ border: 'none', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', borderRadius: '10px' }}>
                  <Card.Body>
                    <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>{skill.name}</h5>
                    <div style={{ position: 'relative', height: '10px', backgroundColor: '#e9ecef', borderRadius: '10px', overflow: 'hidden' }}>
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          height: '100%',
                          width: `${skill.level}%`,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          borderRadius: '10px',
                          transition: 'width 0.5s ease'
                        }}
                      />
                    </div>
                    <p className="text-muted mt-2 mb-0" style={{ fontSize: '0.9rem' }}>{skill.level}%</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Projects Section */}
      <section id="projects-section" style={{ padding: '80px 0', backgroundColor: '#f8f9fa' }}>
        <Container>
          <h2 className="text-center mb-5" style={{ fontSize: '2.5rem', fontWeight: '700', color: '#333' }}>
            Featured Projects
          </h2>
          <Row>
            {projects.map((project) => (
              <Col lg={4} md={6} key={project.id} className="mb-4">
                <Card 
                  style={{ 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', 
                    borderRadius: '15px',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    height: '100%'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                  </div>
                  <Card.Body>
                    <h4 style={{ color: '#333', marginBottom: '1rem', fontWeight: '600' }}>
                      {project.title}
                    </h4>
                    <p style={{ color: '#666', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                      {project.description}
                    </p>
                    <div style={{ marginBottom: '1rem' }}>
                      {project.technologies.map((tech, index) => (
                        <Badge
                          key={index}
                          bg="primary"
                          style={{
                            marginRight: '0.5rem',
                            marginBottom: '0.5rem',
                            padding: '5px 12px',
                            borderRadius: '20px',
                            fontSize: '0.85rem'
                          }}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      variant="outline-primary"
                      style={{
                        borderRadius: '20px',
                        padding: '8px 20px',
                        fontWeight: '600'
                      }}
                    >
                      View Project →
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Certifications Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'white' }}>
        <Container>
          <h2 className="text-center mb-5" style={{ fontSize: '2.5rem', fontWeight: '700', color: '#333' }}>
            Certifications
          </h2>
          <Row>
            {certifications.map((cert) => (
              <Col lg={4} md={6} key={cert.id} className="mb-4">
                <Card 
                  style={{ 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', 
                    borderRadius: '15px',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    height: '100%'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  <div style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '2rem',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      backgroundColor: 'white',
                      margin: '0 auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      color: '#667eea'
                    }}>
                      🏆
                    </div>
                  </div>
                  <Card.Body style={{ padding: '2rem' }}>
                    <h5 style={{ color: '#333', marginBottom: '0.5rem', fontWeight: '600' }}>
                      {cert.name}
                    </h5>
                    <p style={{ color: '#667eea', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {cert.issuer}
                    </p>
                    <p style={{ color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                      Issued: {cert.date}
                    </p>
                    <p style={{ color: '#999', fontSize: '0.85rem', marginBottom: '1rem' }}>
                      {cert.credential}
                    </p>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      style={{
                        borderRadius: '20px',
                        padding: '6px 16px',
                        fontWeight: '600'
                      }}
                      onClick={() => {
                        if (cert.verificationLink) {
                          window.open(cert.verificationLink, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      disabled={!cert.verificationLink}
                    >
                      Verify Certificate
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Contact Section */}
      <section style={{ 
        padding: '80px 0', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                Let's Connect
              </h2>
              <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
                I'm always open to discussing data analysis projects, new opportunities, or just having a chat about data science.
              </p>
              <div>
                <Button 
                  variant="light" 
                  size="lg"
                  style={{
                    marginRight: '1rem',
                    borderRadius: '30px',
                    padding: '12px 30px',
                    fontWeight: '600'
                  }}
                  onClick={() => {
                    window.location.href = 'mailto:naganainika@myworkmails.com';
                  }}
                >
                  📧 Email Me
                </Button>
                <Button 
                  variant="outline-light" 
                  size="lg"
                  style={{
                    marginRight: '1rem',
                    borderRadius: '30px',
                    padding: '12px 30px',
                    fontWeight: '600'
                  }}
                  onClick={() => {
                    window.open('https://www.linkedin.com/in/naga-nainika-bapathu-649219342/', '_blank', 'noopener,noreferrer');
                  }}
                >
                  💼 LinkedIn
                </Button>
                
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer style={{ 
        backgroundColor: '#2c3e50', 
        color: 'white', 
        padding: '2rem 0',
        textAlign: 'center'
      }}>
        <Container>
          <p style={{ margin: 0, opacity: 0.8 }}>
            © 2025 Naga Nainika Bapathu. All rights reserved. | Data Analyst Portfolio
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default DataAnalystPortfolio;
