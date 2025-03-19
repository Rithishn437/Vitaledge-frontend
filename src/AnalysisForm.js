import React, { useState } from 'react';
import { Form, Button, Col, Row, Card, Container } from 'react-bootstrap';
import Results from './Results';

function AnalysisForm() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData();
    formData.append('age', age);
    formData.append('gender', gender);
    formData.append('symptoms', symptoms);
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      setResult(result);
      console.log('Backend response:', result);
    } catch (error) {
      console.error('Fetch error:', error);
      setError(error.message);
    }
  };

  const handleBack = () => {
    setResult(null);
    setAge('');
    setGender('');
    setSymptoms('');
    setFile(null);
    setError(null);
  };

  return (
    <Container className="mt-4" style={{ maxWidth: '900px' }}>
      {result ? (
        <Results data={result} onBack={handleBack} />
      ) : error ? (
        <Card className="shadow-lg border-0 text-center p-4" style={{ background: '#FFF', borderRadius: '15px' }}>
          <h3 style={{ color: '#DC3545', fontWeight: 'bold' }}>Error</h3>
          <p style={{ color: '#343A40' }}>{error}</p>
          <Button variant="outline-primary" onClick={handleBack}>Try Again</Button>
        </Card>
      ) : (
        <Card className="shadow-lg border-0" style={{ background: '#FFF', borderRadius: '15px', overflow: 'hidden' }}>
          <div style={{
            background: 'linear-gradient(135deg, #007BFF, #00C4B4)',
            padding: '20px',
            color: '#FFF',
            textAlign: 'center',
            borderRadius: '15px 15px 0 0'
          }}>
            <h2 style={{ fontWeight: 'bold', margin: 0 }}>Start Your Health Analysis</h2>
            <p style={{ fontSize: '14px', opacity: 0.9 }}>Upload your blood report for AI-powered insights</p>
          </div>
          <Card.Body className="p-4" style={{ background: '#F8F9FA' }}>
            <Form onSubmit={handleSubmit}>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="age">
                    <Form.Label style={{ color: '#343A40', fontWeight: 'bold' }}>Age</Form.Label>
                    <Form.Control
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g., 25"
                      required
                      style={{ borderColor: '#007BFF', fontSize: '14px', boxShadow: '0 2px 5px rgba(0,123,255,0.1)' }}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="gender">
                    <Form.Label style={{ color: '#343A40', fontWeight: 'bold' }}>Gender</Form.Label>
                    <Form.Select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      required
                      style={{ borderColor: '#007BFF', fontSize: '14px', boxShadow: '0 2px 5px rgba(0,123,255,0.1)' }}
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group controlId="symptoms" className="mb-3">
                <Form.Label style={{ color: '#343A40', fontWeight: 'bold' }}>Symptoms</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g., fatigue, headache"
                  style={{ borderColor: '#00C4B4', fontSize: '14px', boxShadow: '0 2px 5px rgba(0,196,180,0.1)' }}
                />
                <Form.Text style={{ color: '#6C757D', fontSize: '12px' }}>Optional: List any symptoms you're experiencing.</Form.Text>
              </Form.Group>
              <Form.Group controlId="file" className="mb-4">
                <Form.Label style={{ color: '#343A40', fontWeight: 'bold' }}>Blood Report</Form.Label>
                <Form.Control
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  accept=".pdf,.jpg,.jpeg,.png"
                  required
                  style={{ borderColor: '#007BFF', fontSize: '14px', boxShadow: '0 2px 5px rgba(0,123,255,0.1)' }}
                />
                <Form.Text style={{ color: '#6C757D', fontSize: '12px' }}>Supported formats: PDF, JPG, PNG</Form.Text>
              </Form.Group>
              <div className="text-center">
                <Button
                  type="submit"
                  style={{
                    backgroundColor: '#007BFF',
                    borderColor: '#007BFF',
                    fontWeight: 'bold',
                    padding: '10px 30px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#007BFF'}
                >
                  Analyze
                </Button>
              </div>
              <p className="text-center mt-3" style={{ color: '#28A745', fontSize: '12px', fontWeight: 'bold' }}>
                Get instant insights in seconds!
              </p>
            </Form>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}

export default AnalysisForm;