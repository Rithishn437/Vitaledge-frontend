import React, { useState } from 'react';
import { Container, Card, Table, Button, Badge, Collapse, Alert } from 'react-bootstrap';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function Results({ data, onBack }) {
  const [openDetails, setOpenDetails] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  // Guard against undefined/null data
  if (!data || !data.user_info || !data.analysis) {
    return (
      <Container className="mt-4" style={{ maxWidth: '900px' }}>
        <Card className="shadow-sm border-0 text-center p-4" style={{ background: '#FFF' }}>
          <h3 style={{ color: '#DC3545', fontWeight: 'bold' }}>No Data Available</h3>
          <p style={{ color: '#343A40' }}>Please try analyzing again.</p>
          <Button variant="outline-primary" onClick={onBack}>Back</Button>
        </Card>
      </Container>
    );
  }

  const { user_info, analysis } = data;

  // Ensure all required parameters are present for the chart
  const requiredParams = ['hemoglobin', 'rbc', 'wbc', 'platelet'];
  const hasAllParams = requiredParams.every(param => analysis.blood_parameters[param] !== undefined);

  const chartData = {
    labels: ['Hb', 'RBC', 'WBC', 'Platelet'],
    datasets: [{
      label: 'Values',
      data: hasAllParams
        ? [
            analysis.blood_parameters.hemoglobin,
            analysis.blood_parameters.rbc,
            analysis.blood_parameters.wbc,
            analysis.blood_parameters.platelet
          ]
        : [0, 0, 0, 0],
      borderColor: '#00C4B4',
      backgroundColor: 'rgba(0, 196, 180, 0.2)',
      tension: 0.3,
      pointRadius: 3
    }]
  };

  const historyData = {
    labels: ['D1', 'D2', 'D3'],
    datasets: hasAllParams
      ? [
          { label: 'Hb (g/dL)', data: [12, 11.5, analysis.blood_parameters.hemoglobin], borderColor: '#00C4B4', tension: 0.3, pointRadius: 3 },
          { label: 'RBC (million/µL)', data: [4.6, 4.5, analysis.blood_parameters.rbc], borderColor: '#FF6384', tension: 0.3, pointRadius: 3 },
          { label: 'WBC (/µL)', data: [7000, 7200, analysis.blood_parameters.wbc], borderColor: '#28A745', tension: 0.3, pointRadius: 3 },
          { label: 'Platelet (/µL)', data: [250000, 260000, analysis.blood_parameters.platelet], borderColor: '#6C757D', tension: 0.3, pointRadius: 3 }
        ]
      : [
          { label: 'Hb (g/dL)', data: [0, 0, 0], borderColor: '#00C4B4', tension: 0.3, pointRadius: 3 },
          { label: 'RBC (million/µL)', data: [0, 0, 0], borderColor: '#FF6384', tension: 0.3, pointRadius: 3 },
          { label: 'WBC (/µL)', data: [0, 0, 0], borderColor: '#28A745', tension: 0.3, pointRadius: 3 },
          { label: 'Platelet (/µL)', data: [0, 0, 0], borderColor: '#6C757D', tension: 0.3, pointRadius: 3 }
        ]
  };

  const statusSummary = Object.values(analysis.parameter_status).reduce((acc, status) => {
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  const downloadExcel = async () => {
    try {
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/download-excel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to download Excel file');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'VitalEdge_Analysis.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
      setDownloadError(null);
    } catch (error) {
      setDownloadError('Failed to download Excel file. Please try again later.');
    }
  };

  const downloadText = () => {
    const textContent = `
    VitalEdge Analysis Report
    -----------------------
    Age: ${user_info.age}
    Gender: ${user_info.gender}
    Symptoms: ${user_info.symptoms || 'None'}
    
    Blood Parameters:
    ${Object.entries(analysis.blood_parameters).map(([key, value]) => 
      `${key}: ${value} (${analysis.parameter_status[key] || 'N/A'}, Range: ${analysis.reference_ranges[key]?.low || 'N/A'} - ${analysis.reference_ranges[key]?.high || 'N/A'})`
    ).join('\n')}
    
    Predicted Condition: ${analysis.predicted_condition}
    Dietary Recommendations: ${analysis.dietary_recommendations.join(', ')}
    `;
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'VitalEdge_Analysis.txt';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Container className="mt-4" style={{ maxWidth: '900px' }}>
      <Card className="shadow-sm border-0" style={{ background: 'linear-gradient(135deg, #F8F9FA, #E9ECEF)' }}>
        <Card.Body>
          <h2 className="text-center mb-4" style={{ color: '#007BFF', fontWeight: 'bold' }}>Analysis Results</h2>

          {downloadError && (
            <Alert variant="danger" onClose={() => setDownloadError(null)} dismissible>
              {downloadError}
            </Alert>
          )}

          <Card className="mb-3 border-0" style={{ background: '#FFF' }}>
            <Card.Body className="p-3">
              <h5 style={{ color: '#343A40', fontWeight: 'bold' }}>User Info</h5>
              <p><strong>Age:</strong> {user_info.age}</p>
              <p><strong>Gender:</strong> {user_info.gender}</p>
              <p><strong>Symptoms:</strong> {user_info.symptoms || 'None'}</p>
            </Card.Body>
          </Card>

          <Card className="mb-3 border-0" style={{ background: '#FFF' }}>
            <Card.Body className="p-3">
              <h5 style={{ color: '#343A40', fontWeight: 'bold' }}>Status Overview</h5>
              <p>
                <Badge bg="danger" className="me-2">Low: {statusSummary['Low'] || 0}</Badge>
                <Badge bg="success" className="me-2">Normal: {statusSummary['Normal'] || 0}</Badge>
                <Badge bg="warning">High: {statusSummary['High'] || 0}</Badge>
              </p>
            </Card.Body>
          </Card>

          <Card className="mb-3 border-0" style={{ background: '#FFF' }}>
            <Card.Body className="p-3">
              <h5 style={{ color: '#343A40', fontWeight: 'bold' }}>Blood Parameters</h5>
              <Table size="sm" bordered hover>
                <thead style={{ backgroundColor: '#007BFF', color: '#FFF' }}>
                  <tr>
                    <th>Param</th>
                    <th>Value</th>
                    <th>Status</th>
                    <th>Range</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(analysis.blood_parameters).map(([key, value]) => (
                    <tr key={key}>
                      <td>{key.slice(0, 3)}</td>
                      <td>{value}</td>
                      <td>
                        <Badge bg={analysis.parameter_status[key] === 'Low' ? 'danger' : analysis.parameter_status[key] === 'High' ? 'warning' : 'success'}>
                          {analysis.parameter_status[key] || 'N/A'}
                        </Badge>
                      </td>
                      <td>{analysis.reference_ranges[key] ? `${analysis.reference_ranges[key].low}-${analysis.reference_ranges[key].high}` : 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>

          <Card className="mb-3 border-0" style={{ background: '#FFF' }}>
            <Card.Body className="p-3">
              <h5 style={{ color: '#343A40', fontWeight: 'bold' }}>Condition</h5>
              <p
                style={{
                  color: analysis.predicted_condition === 'Danger' ? '#DC3545' :
                         analysis.predicted_condition === 'Critical' ? '#FF4500' :
                         analysis.predicted_condition === 'Anemia' ? '#FFA500' :
                         analysis.predicted_condition === 'Infection' ? '#FF6347' :
                         '#28A745',
                  fontWeight: 'bold'
                }}
              >
                {analysis.predicted_condition}
                {analysis.predicted_condition === 'Critical' && (
                  <span style={{ fontSize: '12px', marginLeft: '10px', color: '#FF4500' }}>
                    (Immediate Doctor Consultation Needed - Heart Attack Risk)
                  </span>
                )}
                {analysis.predicted_condition === 'Danger' && (
                  <span style={{ fontSize: '12px', marginLeft: '10px', color: '#DC3545' }}>
                    (Urgent Medical Attention Required)
                  </span>
                )}
              </p>
            </Card.Body>
          </Card>

          <Card className="mb-3 border-0" style={{ background: '#FFF' }}>
            <Card.Body className="p-3">
              <h5 style={{ color: '#343A40', fontWeight: 'bold' }}>Recommendations</h5>
              <ul style={{ paddingLeft: '20px' }}>
                {analysis.dietary_recommendations.map((rec, index) => (
                  <li
                    key={index}
                    style={{
                      color: rec.toLowerCase().includes('error') || rec.toLowerCase().includes('consult') ? '#DC3545' : '#28A745'
                    }}
                  >
                    {rec}
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card>

          <Card className="mb-3 border-0" style={{ background: '#FFF' }}>
            <Card.Body className="p-3">
              <h5 style={{ color: '#343A40', fontWeight: 'bold' }}>Trends</h5>
              <div style={{ height: '150px' }}>
                <Line
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      y: {
                        beginAtZero: true,
                        ticks: {
                          font: { size: 10 },
                          callback: (value) => value >= 1000 ? `${value / 1000}K` : value
                        }
                      },
                      x: { ticks: { font: { size: 10 } } }
                    },
                    plugins: {
                      legend: { labels: { font: { size: 10 } } },
                      tooltip: {
                        bodyFont: { size: 10 },
                        callbacks: {
                          label: (context) => {
                            const label = context.dataset.label || '';
                            const value = context.raw;
                            const index = context.dataIndex;
                            const units = ['', ' million/µL', ' /µL', ' /µL'];
                            return `${label}: ${value}${units[index]}`;
                          }
                        }
                      }
                    }
                  }}
                />
              </div>
              <Button
                variant="link"
                onClick={() => setOpenDetails(!openDetails)}
                className="p-0 mt-2"
                style={{ color: '#007BFF' }}
              >
                {openDetails ? 'Hide History' : 'Show History'}
              </Button>
              <Collapse in={openDetails}>
                <div style={{ height: '150px', marginTop: '10px' }}>
                  <Line
                    data={historyData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: {
                            font: { size: 10 },
                            callback: (value) => value >= 1000 ? `${value / 1000}K` : value
                          }
                        },
                        x: { ticks: { font: { size: 10 } } }
                      },
                      plugins: {
                        legend: { labels: { font: { size: 10 } } },
                        tooltip: {
                          bodyFont: { size: 10 },
                          callbacks: {
                            label: (context) => {
                              const label = context.dataset.label || '';
                              const value = context.raw;
                              return `${label}: ${value}`;
                            }
                          }
                        }
                      }
                    }}
                  />
                </div>
              </Collapse>
            </Card.Body>
          </Card>

          <div className="text-center">
            <Button variant="primary" className="me-2" onClick={downloadExcel} style={{ backgroundColor: '#007BFF', borderColor: '#007BFF' }}>Excel</Button>
            <Button variant="secondary" className="me-2" onClick={downloadText} style={{ backgroundColor: '#6C757D', borderColor: '#6C757D' }}>Text</Button>
            <Button variant="outline-primary" onClick={onBack}>Back</Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Results;