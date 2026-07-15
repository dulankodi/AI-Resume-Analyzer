// src/App.jsx
import { useState } from 'react';

const BACKEND_BASE_URL = 'http://localhost:3000';

function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0] || null);
    setError('');
  };

  const handlePipelineSubmit = async (e) => {
    e.preventDefault();
    
    if (!resumeFile) {
      setError('Please select a resume PDF file to upload.');
      return;
    }
    if (!jobDescription.trim()) {
      setError('Please paste a target job description.');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      // Create multipart/form-data payload matching your backend expectations
      const formData = new FormData();
      formData.append('resume', resumeFile);
      formData.append('jobDescription', jobDescription);

      const response = await fetch(`${BACKEND_BASE_URL}/api/resumes/upload-and-analyze`, {
        method: 'POST',
        body: formData, // No headers needed, fetch configures form-data boundary contexts automatically
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'The evaluation pipeline failed to complete.');
      }

      // Capture structured data straight from your unified response schema
      setAnalysis(result.data.analysis);

    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred connecting to the backend service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '60px auto', 
      padding: '45px', 
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.03)'
    }}>
      <header style={{ paddingBottom: '24px', marginBottom: '32px', borderBottom: '1px solid #f1f5f9' }}>
        <h1 style={{ 
          margin: 0, 
          padding: '10px',
          fontSize: '32px', 
          fontWeight: '800', 
          background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px'
        }}>
          AI Resume Analyzer & Matcher
        </h1>
        <p style={{ margin: '8px 0 0', color: '#64748b', fontSize: '16px', fontWeight: '400' }}>
          Upload your PDF resume against target benchmarks for instant tracking analytics.
        </p>
      </header>

      {error && (
        <div style={{ 
          backgroundColor: '#fef2f2', 
          color: '#ef4444', 
          padding: '16px', 
          borderRadius: '10px', 
          marginBottom: '24px', 
          fontWeight: '500',
          border: '1px solid #fee2e2',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '15px'
        }}>
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handlePipelineSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontWeight: '600', color: '#1e293b', fontSize: '15px' }}>1. Upload Resume PDF</label>
          <div style={{
            border: '2px dashed #cbd5e1',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'center',
            backgroundColor: '#f8fafc',
            cursor: 'pointer',
            transition: 'border-color 0.2s'
          }}>
            <input 
              type="file" 
              accept="application/pdf" 
              onChange={handleFileChange}
              style={{ 
                fontSize: '15px',
                color: '#475569',
                cursor: 'pointer'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontWeight: '600', color: '#1e293b', fontSize: '15px' }}>2. Target Job Description</label>
          <textarea
            rows={8}
            placeholder="Paste the company's job requirements, core competencies, or entire posting here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '16px', 
              borderRadius: '12px', 
              border: '1px solid #e2e8f0', 
              boxSizing: 'border-box', 
              fontFamily: 'inherit',
              fontSize: '15px',
              color: '#334155',
              lineHeight: '1.6',
              backgroundColor: '#ffffff',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.01)',
              outline: 'none'
            }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '16px', 
            backgroundColor: '#0f172a', 
            color: '#ffffff', 
            border: 'none', 
            borderRadius: '12px', 
            fontSize: '16px', 
            fontWeight: '600', 
            cursor: loading ? 'not-allowed' : 'pointer', 
            opacity: loading ? 0.7 : 1,
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
            transition: 'transform 0.1s, background-color 0.2s'
          }}
        >
          {loading ? 'Processing System Pipeline...' : 'Scan & Analyze Match'}
        </button>
      </form>

      {/* Analysis Results Metrics Display Panel */}
      {analysis && (
        <section style={{ 
          marginTop: '48px', 
          padding: '32px', 
          border: '1px solid #e2e8f0', 
          borderRadius: '16px', 
          backgroundColor: '#ffffff',
          boxShadow: '0 10px 25px rgba(0,0,0,0.02)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '28px', 
            borderBottom: '1px solid #f1f5f9', 
            paddingBottom: '20px' 
          }}>
            <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '700', color: '#1e293b' }}>Evaluation Report</h2>
            <div style={{ 
              backgroundColor: analysis.score >= 70 ? '#10b981' : '#f59e0b', 
              color: '#ffffff', 
              padding: '10px 20px', 
              borderRadius: '30px', 
              fontWeight: '700', 
              fontSize: '18px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
            }}>
              Match Score: {analysis.score}%
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
            <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
              <h3 style={{ color: '#10b981', margin: '0 0 14px 0', fontSize: '16px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                🌟 Key Strengths
              </h3>
              <ul style={{ paddingLeft: '20px', margin: 0, color: '#475569', lineHeight: '1.6', fontSize: '15px' }}>
                {analysis.strengths?.map((item, index) => <li key={index} style={{ marginBottom: '8px' }}>{item}</li>)}
              </ul>
            </div>

            <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
              <h3 style={{ color: '#ef4444', margin: '0 0 14px 0', fontSize: '16px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                ⚠️ Core Weaknesses
              </h3>
              <ul style={{ paddingLeft: '20px', margin: 0, color: '#475569', lineHeight: '1.6', fontSize: '15px' }}>
                {analysis.weaknesses?.map((item, index) => <li key={index} style={{ marginBottom: '8px' }}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ marginTop: '28px', paddingTop: '24px', borderTop: '1px solid #f1f5f9' }}>
            <h3 style={{ color: '#f97316', margin: '0 0 14px 0', fontSize: '16px', fontWeight: '700' }}>
              🔍 Missing Skills & Keywords
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {analysis.missingSkills?.map((skill, index) => (
                <span key={index} style={{ 
                  backgroundColor: '#fff7ed', 
                  color: '#c2410c', 
                  padding: '8px 14px', 
                  borderRadius: '8px', 
                  fontSize: '14px', 
                  fontWeight: '600',
                  border: '1px solid #ffedd5'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;