import React from 'react';
import { Container, Card, Button, Row, Col } from 'react-bootstrap';

function Home() {
  return (
    <Container className="mt-4" style={{ maxWidth: '1200px' }}> {/* Increased maxWidth for larger layout */}
      <Card className="shadow-lg border-0" style={{ background: '#FFF', borderRadius: '15px', overflow: 'hidden' }}>
        {/* Gradient Header */}
        <div style={{
          background: 'linear-gradient(135deg, #007BFF, #00C4B4)',
          padding: '30px', // Increased padding for prominence
          color: '#FFF',
          textAlign: 'center',
          borderRadius: '15px 15px 0 0'
        }}>
          <h2 style={{ fontWeight: 'bold', fontSize: '28px', margin: 0 }}>Welcome to VitalEdge</h2>
          <p style={{ fontSize: '16px', opacity: 0.9 }}>Your AI-powered health companion</p>
        </div>

        <Card.Body className="p-5" style={{ background: '#F8F9FA' }}> {/* Increased padding */}
          <h4 style={{ color: '#343A40', fontWeight: 'bold', textAlign: 'center', marginBottom: '30px', fontSize: '20px' }}>
            Health Awareness Hub
          </h4>


          <Row className="g-4"> 

            <Col md={4}> 
              <Card className="shadow-sm border-0 h-100" style={{ background: '#FFF', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                <Card.Body className="p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h5 style={{ color: '#007BFF', fontWeight: 'bold', fontSize: '18px' }}>Dengue fever - Symptoms and causes</h5>
                    <p style={{ color: '#343A40', fontSize: '14px', lineHeight: '1.6', marginTop: '10px' }}>
                    Dengue fever is a mosquito-borne viral infection causing high fever, severe body aches, rash, and sometimes bleeding complications. It is spread by Aedes mosquitoes, mainly in tropical and subtropical regions.
                    </p>
                  </div>
                  <Button
                    href="https://youtu.be/51AECqscavc?si=-FCeoIeYT9nuLh6j" 
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#DC3545',
                      borderColor: '#DC3545',
                      fontWeight: 'bold',
                      padding: '10px 25px',
                      fontSize: '14px',
                      marginTop: '15px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#B02A37';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#DC3545';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Watch Video
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Section 2: Virus Awareness */}
            <Col md={4}>
              <Card className="shadow-sm border-0 h-100" style={{ background: '#FFF', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                <Card.Body className="p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h5 style={{ color: '#007BFF', fontWeight: 'bold', fontSize: '18px' }}>Viral fever - Symptoms and causes</h5>
                    <p style={{ color: '#343A40', fontSize: '14px', lineHeight: '1.6', marginTop: '10px' }}>
                    Viral fever is caused by viral infections and leads to symptoms like high fever, chills, body aches, fatigue, and headaches. It spreads through airborne droplets, contaminated surfaces, or insect bites, depending on the virus.
                    </p>
                  </div>
                  <Button
                    href="https://youtu.be/B3RHn9aPv2c?si=lYqciMG08NQrT3yU" // Example: Dengue awareness
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#DC3545',
                      borderColor: '#DC3545',
                      fontWeight: 'bold',
                      padding: '10px 25px',
                      fontSize: '14px',
                      marginTop: '15px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#B02A37';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#DC3545';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Watch Video
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Section 3: Virus Awareness (Duplicate for example; replace with new topic) */}
            <Col md={4}>
              <Card className="shadow-sm border-0 h-100" style={{ background: '#FFF', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                <Card.Body className="p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h5 style={{ color: '#007BFF', fontWeight: 'bold', fontSize: '18px' }}> Malaria - Symptoms and causes</h5>
                    <p style={{ color: '#343A40', fontSize: '14px', lineHeight: '1.6', marginTop: '10px' }}>
                    Malaria is a mosquito-borne disease caused by Plasmodium parasites, transmitted through Anopheles mosquito bites. Symptoms include high fever, chills, sweating, headache, muscle pain, nausea, and, in severe cases, organ failure.
                    </p>
                  </div>
                  <Button
                    href="https://youtu.be/qw6jnFqZ-Hk?si=UpIBZj5md-lLz4Vr" // Example: Dengue awareness
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#DC3545',
                      borderColor: '#DC3545',
                      fontWeight: 'bold',
                      padding: '10px 25px',
                      fontSize: '14px',
                      marginTop: '15px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#B02A37';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#DC3545';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Watch Video
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="shadow-sm border-0 h-100" style={{ background: '#FFF', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                <Card.Body className="p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h5 style={{ color: '#007BFF', fontWeight: 'bold', fontSize: '18px' }}>Chikungunya - Symptoms and causes</h5>
                    <p style={{ color: '#343A40', fontSize: '14px', lineHeight: '1.6', marginTop: '10px' }}>
                      Chikungunya is a viral disease transmitted by Aedes mosquitoes, causing high fever, severe joint pain, rash, headache, and muscle pain. It spreads through mosquito bites, mainly in tropical and subtropical regions.
                    </p>
                  </div>
                  <Button
                    href="https://youtu.be/mVQgI-BoMDE?si=HH22TihTFNjc05Tt" // Example: Dengue awareness
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#DC3545',
                      borderColor: '#DC3545',
                      fontWeight: 'bold',
                      padding: '10px 25px',
                      fontSize: '14px',
                      marginTop: '15px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#B02A37';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#DC3545';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Watch Video
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="shadow-sm border-0 h-100" style={{ background: '#FFF', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                <Card.Body className="p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h5 style={{ color: '#007BFF', fontWeight: 'bold', fontSize: '18px' }}>Jaundice - Symptoms and Causes</h5>
                    <p style={{ color: '#343A40', fontSize: '14px', lineHeight: '1.6', marginTop: '10px' }}>
                    Jaundice causes yellowing of the skin, eyes, and mucous membranes due to excess bilirubin in the blood. It is caused by liver diseases, infections, bile duct blockages, or excessive breakdown of red blood cells.
                    </p>
                  </div>
                  <Button
                    href="https://youtu.be/Tg4bFApuD-8?si=_9E8us7PMlX_dhzN" // Example: Dengue awareness
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: '#DC3545',
                      borderColor: '#DC3545',
                      fontWeight: 'bold',
                      padding: '10px 25px',
                      fontSize: '14px',
                      marginTop: '15px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#B02A37';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#DC3545';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Watch Video
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Call to Action */}
          <p style={{ color: '#28A745', fontWeight: 'bold', textAlign: 'center', marginTop: '30px', fontSize: '16px' }}>
            Ready to analyze your blood report? Click "Health Analysis" above!
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Home;