'use client';

import { useState, useEffect } from 'react';
import { rfps as sampleRfps } from '../data/rfps';

export default function EvaluationPage() {
  // State for all RFPs (sample + uploaded)
  const [allRfps, setAllRfps] = useState(sampleRfps);
  const [selectedRfpId, setSelectedRfpId] = useState('');
  
  // Load uploaded RFPs from localStorage on mount
  useEffect(() => {
    const uploadedRfps = JSON.parse(localStorage.getItem('uploadedRfps') || '[]');
    const latestRfpId = localStorage.getItem('latestRfpId');
    const combined = [...sampleRfps, ...uploadedRfps];
    setAllRfps(combined);
    
    // Set selected RFP to latest uploaded or first sample
    setSelectedRfpId(latestRfpId || combined[0]?.rfp_id || '');
  }, []);
  
  // Get the selected RFP data
  const selectedRfp = allRfps.find(rfp => rfp.rfp_id === selectedRfpId) || allRfps[0];
  
  // Function to delete an uploaded RFP
  const handleDeleteRfp = (rfpId) => {
    if (confirm('Are you sure you want to delete this RFP?')) {
      const uploadedRfps = JSON.parse(localStorage.getItem('uploadedRfps') || '[]');
      const filtered = uploadedRfps.filter(rfp => rfp.rfp_id !== rfpId);
      localStorage.setItem('uploadedRfps', JSON.stringify(filtered));
      
      // Update state
      const combined = [...sampleRfps, ...filtered];
      setAllRfps(combined);
      
      // If deleted RFP was selected, select first available
      if (selectedRfpId === rfpId) {
        setSelectedRfpId(combined[0]?.rfp_id || '');
      }
    }
  };
  
  // Check if RFP is uploaded (not a sample)
  const isUploadedRfp = selectedRfp && !sampleRfps.find(rfp => rfp.rfp_id === selectedRfp.rfp_id);
  
  // State for showing recommendation report
  const [showReport, setShowReport] = useState(false);
  
  // Generate recommendation based on score
  const getRecommendation = (score) => {
    if (score >= 85) return { decision: 'Strong Pursue', color: '#059669', description: 'Excellent fit with strong capabilities alignment' };
    if (score >= 75) return { decision: 'Pursue with Caution', color: '#0891b2', description: 'Good fit but requires careful gap management' };
    if (score >= 65) return { decision: 'Consider', color: '#d97706', description: 'Moderate fit with significant gaps to address' };
    return { decision: 'Do Not Pursue', color: '#dc2626', description: 'Poor fit with major capability gaps' };
  };
  
  // Generate strengths and gaps from evaluation data
  const generateReportData = () => {
    if (!selectedRfp) return { strengths: [], gaps: [], actions: [] };
    
    const strengths = [];
    const gaps = [];
    const actions = [];
    
    // Analyze capability matches for strengths and gaps
    evaluationData.capabilityMatches.forEach(cap => {
      if (cap.match >= 85) {
        strengths.push(`Strong ${cap.name} capabilities (${cap.match}% match)`);
      } else if (cap.match < 70) {
        gaps.push(`Limited ${cap.name} capabilities (${cap.match}% match)`);
        actions.push(`Investigate partnerships or hiring for ${cap.name}`);
      }
    });
    
    // Analyze requirements for gaps
    const lowMatchReqs = evaluationData.requirements.filter(req => req.match < 75);
    if (lowMatchReqs.length > 0) {
      gaps.push(`${lowMatchReqs.length} requirements with match scores below 75%`);
      actions.push('Conduct detailed technical review of low-scoring requirements');
    }
    
    // Add standard actions
    if (evaluationData.overallMatch < 85) {
      actions.push('Review personnel availability and skill gaps');
      actions.push('Assess technical resource requirements');
      actions.push('Conduct competitive analysis');
    }
    
    // Add from existing evaluation data if available
    if (selectedRfp.evaluation_result.strengths) {
      strengths.push(...selectedRfp.evaluation_result.strengths);
    }
    if (selectedRfp.evaluation_result.gaps) {
      gaps.push(...selectedRfp.evaluation_result.gaps);
    }
    
    return { strengths, gaps, actions };
  };
  
  // Evaluation data from the selected RFP
  const evaluationData = selectedRfp ? {
    rfpTitle: selectedRfp.title,
    overallMatch: selectedRfp.evaluation_result.overall_score,
    requirements: selectedRfp.requirements.map((req, index) => {
      const match = selectedRfp.evaluation_result.requirement_matches.find(m => m.req_id === req.req_id);
      return {
        id: index + 1,
        text: req.description,
        match: match ? match.match_score : 0,
        capabilities: match ? [match.capability_name] : []
      };
    }),
    capabilityMatches: [
      ...new Set(selectedRfp.evaluation_result.requirement_matches.map(match => match.capability_name))
    ].map(capName => {
      const matches = selectedRfp.evaluation_result.requirement_matches.filter(m => m.capability_name === capName);
      const avgScore = matches.reduce((sum, m) => sum + m.match_score, 0) / matches.length;
      return {
        name: capName,
        match: Math.round(avgScore)
      };
    })
  } : {
    rfpTitle: 'No RFP Selected',
    overallMatch: 0,
    requirements: [],
    capabilityMatches: []
  };

  // Inline styles
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '3rem 1.5rem',
    },
    header: {
      marginBottom: '3rem',
    },
    title: {
      fontSize: '2.25rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      color: '#ffffff',
    },
    titleSpan: {
      color: '#22d3ee', // cyan-400
    },
    subtitle: {
      color: '#9ca3af', // gray-400
      marginBottom: '1rem',
      maxWidth: '36rem',
    },
    rfpTitle: {
      fontSize: '1.25rem',
      color: '#d1d5db',
      marginBottom: '2rem',
    },
    card: {
      background: 'linear-gradient(to bottom right, #111827, #000000)',
      padding: '1.5rem',
      borderRadius: '0.5rem',
      border: '1px solid #1f2937',
      marginBottom: '2rem',
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#ffffff',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    scoreCircle: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      backgroundColor: '#065f46', // green-800
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontWeight: 'bold',
      fontSize: '1.25rem',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(1, 1fr)',
      gap: '1.5rem',
      marginTop: '2rem',
    },
    requirementsList: {
      listStyleType: 'none',
      padding: 0,
    },
    requirementItem: {
      padding: '1rem',
      borderBottom: '1px solid #374151',
      color: '#d1d5db',
    },
    requirementHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '0.5rem',
    },
    requirementText: {
      flex: '1',
      paddingRight: '1rem',
    },
    matchScore: {
      padding: '0.25rem 0.5rem',
      borderRadius: '0.25rem',
      fontSize: '0.875rem',
      fontWeight: 'bold',
    },
    capabilityTag: {
      display: 'inline-block',
      backgroundColor: '#1f2937', // gray-800
      color: '#22d3ee', // cyan-400
      fontSize: '0.75rem',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      margin: '0.25rem',
    },
    barContainer: {
      width: '100%',
      backgroundColor: '#1f2937',
      borderRadius: '0.25rem',
      height: '0.75rem',
      marginTop: '0.5rem',
    },
    bar: {
      height: '100%',
      borderRadius: '0.25rem',
    },
    capabilityItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem 0',
      borderBottom: '1px solid #374151',
    },
    capabilityName: {
      color: '#d1d5db',
    },
    capabilityScore: {
      color: '#ffffff',
      fontWeight: 'bold',
      minWidth: '40px',
      textAlign: 'right',
    },
    button: {
      backgroundColor: '#22d3ee', // cyan-500
      color: '#000000',
      fontWeight: '500',
      padding: '0.625rem 1.25rem',
      borderRadius: '0.25rem',
      cursor: 'pointer',
      border: 'none',
      marginTop: '1.5rem',
    },
    buttonHover: {
      backgroundColor: '#67e8f9', // cyan-400
    },
    backLink: {
      marginTop: '3rem',
      display: 'flex',
      alignItems: 'center',
      color: '#22d3ee', // cyan-400
      fontWeight: '500',
      cursor: 'pointer',
    },
    backIcon: {
      marginRight: '0.5rem',
    }
  };

  // Media query for responsive design
  if (typeof window !== 'undefined' && window.innerWidth >= 768) {
    styles.grid.gridTemplateColumns = 'repeat(2, 1fr)';
  }

  // Function to get color based on match percentage
  const getMatchColor = (percentage) => {
    if (percentage >= 90) return '#059669'; // green-600
    if (percentage >= 70) return '#0891b2'; // cyan-600
    if (percentage >= 50) return '#d97706'; // amber-600
    return '#dc2626'; // red-600
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>RFP <span style={styles.titleSpan}>Evaluation</span></h2>
        <p style={styles.subtitle}>
          Analysis of RFP requirements against company capabilities.
        </p>
        
        {/* RFP Selection Dropdown */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#d1d5db' }}>Select RFP:</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <select 
              value={selectedRfpId}
              onChange={(e) => setSelectedRfpId(e.target.value)}
              style={{
                backgroundColor: '#1f2937',
                color: '#ffffff',
                padding: '0.5rem',
                borderRadius: '0.25rem',
                border: '1px solid #374151',
                flex: 1,
                maxWidth: '500px'
              }}
            >
              <optgroup label="Sample RFPs">
                {sampleRfps.map(rfp => (
                  <option key={rfp.rfp_id} value={rfp.rfp_id}>
                    {rfp.title} - {rfp.issuer}
                  </option>
                ))}
              </optgroup>
              {allRfps.filter(rfp => !sampleRfps.find(s => s.rfp_id === rfp.rfp_id)).length > 0 && (
                <optgroup label="Uploaded RFPs">
                  {allRfps.filter(rfp => !sampleRfps.find(s => s.rfp_id === rfp.rfp_id)).map(rfp => (
                    <option key={rfp.rfp_id} value={rfp.rfp_id}>
                      {rfp.title} - {rfp.issuer}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            {isUploadedRfp && (
              <button
                onClick={() => handleDeleteRfp(selectedRfpId)}
                style={{
                  backgroundColor: '#7f1d1d',
                  color: '#fee2e2',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.25rem',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#991b1b'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#7f1d1d'}
              >
                Delete RFP
              </button>
            )}
          </div>
        </div>
        
        <h3 style={styles.rfpTitle}>{evaluationData.rfpTitle}</h3>
        {selectedRfp && (
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#9ca3af', marginBottom: '1rem' }}>
            <div>Issuer: {selectedRfp.issuer}</div>
            <div>Issue Date: {selectedRfp.issue_date}</div>
            <div>Deadline: {selectedRfp.submission_deadline}</div>
          </div>
        )}
      </div>
      
      <div style={styles.card}>
        <div style={styles.cardTitle}>
          <span>Overall Capability Match</span>
          <div 
            style={{
              ...styles.scoreCircle,
              backgroundColor: getMatchColor(evaluationData.overallMatch)
            }}
          >
            {evaluationData.overallMatch}%
          </div>
        </div>
        <div style={styles.barContainer}>
          <div 
            style={{
              ...styles.bar,
              width: `${evaluationData.overallMatch}%`,
              backgroundColor: getMatchColor(evaluationData.overallMatch)
            }}
          ></div>
        </div>
      </div>
      
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Requirements Analysis</h3>
          <ul style={styles.requirementsList}>
            {evaluationData.requirements.map(req => (
              <li key={req.id} style={styles.requirementItem}>
                <div style={styles.requirementHeader}>
                  <div style={styles.requirementText}>{req.text}</div>
                  <div 
                    style={{
                      ...styles.matchScore,
                      backgroundColor: getMatchColor(req.match)
                    }}
                  >
                    {req.match}%
                  </div>
                </div>
                <div>
                  {req.capabilities.map((cap, idx) => (
                    <span key={idx} style={styles.capabilityTag}>{cap}</span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Capability Matches</h3>
          <div>
            {evaluationData.capabilityMatches.map((cap, idx) => (
              <div key={idx} style={styles.capabilityItem}>
                <span style={styles.capabilityName}>{cap.name}</span>
                <span style={styles.capabilityScore}>{cap.match}%</span>
                <div style={{width: '60%'}}>
                  <div style={styles.barContainer}>
                    <div 
                      style={{
                        ...styles.bar,
                        width: `${cap.match}%`,
                        backgroundColor: getMatchColor(cap.match)
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button 
            style={styles.button}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#67e8f9'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22d3ee'}
            onClick={() => setShowReport(!showReport)}
          >
            {showReport ? 'Hide Report' : 'Generate Recommendation Report'}
          </button>
        </div>
      </div>
      
      {/* Recommendation Report */}
      {showReport && selectedRfp && (() => {
        const recommendation = getRecommendation(evaluationData.overallMatch);
        const reportData = generateReportData();
        
        return (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Recommendation Report</h3>
            
            {/* Decision Section */}
            <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#111827', borderRadius: '0.5rem', borderLeft: `4px solid ${recommendation.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: recommendation.color, margin: 0 }}>Decision: {recommendation.decision}</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: recommendation.color }}>{evaluationData.overallMatch}%</div>
              </div>
              <p style={{ color: '#9ca3af', margin: 0 }}>{recommendation.description}</p>
            </div>
            
            {/* Strengths Section */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <svg style={{ marginRight: '0.5rem' }} width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Strengths
              </h4>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {reportData.strengths.map((strength, idx) => (
                  <li key={idx} style={{ padding: '0.75rem', backgroundColor: '#111827', marginBottom: '0.5rem', borderRadius: '0.25rem', color: '#d1d5db', display: 'flex', alignItems: 'flex-start' }}>
                    <span style={{ color: '#10b981', marginRight: '0.5rem', fontSize: '1.25rem' }}>•</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Gap Analysis Section */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#f59e0b', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <svg style={{ marginRight: '0.5rem' }} width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Gap Analysis
              </h4>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {reportData.gaps.map((gap, idx) => (
                  <li key={idx} style={{ padding: '0.75rem', backgroundColor: '#111827', marginBottom: '0.5rem', borderRadius: '0.25rem', color: '#d1d5db', display: 'flex', alignItems: 'flex-start' }}>
                    <span style={{ color: '#f59e0b', marginRight: '0.5rem', fontSize: '1.25rem' }}>•</span>
                    {gap}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Recommended Actions Section */}
            <div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#22d3ee', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <svg style={{ marginRight: '0.5rem' }} width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
                Recommended Actions to Strengthen Case
              </h4>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {reportData.actions.map((action, idx) => (
                  <li key={idx} style={{ padding: '0.75rem', backgroundColor: '#111827', marginBottom: '0.5rem', borderRadius: '0.25rem', color: '#d1d5db', display: 'flex', alignItems: 'flex-start' }}>
                    <span style={{ color: '#22d3ee', marginRight: '0.5rem', fontWeight: 'bold' }}>{idx + 1}.</span>
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })()}
      
      <button 
        style={{
          ...styles.backLink,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          padding: 0
        }} 
        onClick={() => window.location.href = '/'}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          style={styles.backIcon}
          width="20" 
          height="20" 
          viewBox="0 0 20 20" 
          fill="currentColor"
        >
          <path 
            fillRule="evenodd" 
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" 
            clipRule="evenodd" 
          />
        </svg>
        Back to Home
      </button>
    </div>
  );
}