'use client';

import { useState, useEffect } from 'react';

export default function RfpUploadPage() {
  // State for file upload and processing
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [requirements, setRequirements] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [extractionProgress, setExtractionProgress] = useState([]);
  const [currentSection, setCurrentSection] = useState('');
  const [editingRequirement, setEditingRequirement] = useState(null);
  const [rfpMetadata, setRfpMetadata] = useState({
    title: '',
    issuer: '',
    deadline: ''
  });

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (validTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
        setUploadComplete(false);
        setExtractedText('');
        setRequirements([]);
        setCurrentStep(1);
      } else {
        alert('Please upload a PDF, Word document, or text file.');
      }
    }
  };

  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (validTypes.includes(droppedFile.type)) {
        setFile(droppedFile);
        setUploadComplete(false);
        setExtractedText('');
        setRequirements([]);
        setCurrentStep(1);
      } else {
        alert('Please upload a PDF, Word document, or text file.');
      }
    }
  };

  // Handle file upload and processing with real-time extraction simulation
  const handleUpload = () => {
    if (!file) return;
    
    setIsUploading(true);
    setCurrentStep(2);
    setExtractionProgress([]);
    
    const sections = [
      'Document Header',
      'Executive Summary',
      'Project Overview',
      'Technical Requirements',
      'Compliance Requirements',
      'Timeline & Deliverables'
    ];
    
    let sectionIndex = 0;
    const extractionInterval = setInterval(() => {
      if (sectionIndex < sections.length) {
        setCurrentSection(sections[sectionIndex]);
        setExtractionProgress(prev => [...prev, sections[sectionIndex]]);
        sectionIndex++;
      } else {
        clearInterval(extractionInterval);
        
        setTimeout(() => {
          setIsUploading(false);
          setUploadComplete(true);
          
          const simulatedText = `Request for Proposal: Cloud Migration Services
      
Department of Defense is seeking proposals for migrating legacy systems to a secure cloud environment.

Key Requirements:
1. Vendor must have FedRAMP High certification
2. Solution must implement Zero Trust Architecture
3. Migration must be completed within 18 months
4. Vendor must provide 24/7 support during and after migration
5. Proposal must include detailed security compliance documentation
6. Vendor must demonstrate experience with similar DoD projects`;
          
          setExtractedText(simulatedText);
          
          const simulatedRequirements = [
            { id: 1, text: "Vendor must have FedRAMP High certification", confidence: 0.95, editable: false },
            { id: 2, text: "Solution must implement Zero Trust Architecture", confidence: 0.92, editable: false },
            { id: 3, text: "Migration must be completed within 18 months", confidence: 0.98, editable: false },
            { id: 4, text: "Vendor must provide 24/7 support during and after migration", confidence: 0.72, editable: false },
            { id: 5, text: "Proposal must include detailed security compliance documentation", confidence: 0.94, editable: false },
            { id: 6, text: "Vendor must demonstrate experience with similar DoD projects", confidence: 0.68, editable: false }
          ];
          
          setRequirements(simulatedRequirements);
          setRfpMetadata({
            title: file.name.replace(/\.[^/.]+$/, ''),
            issuer: 'Department of Defense',
            deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          });
        }, 500);
      }
    }, 400);
  };

  // Handle requirement editing
  const handleEditRequirement = (reqId) => {
    setEditingRequirement(reqId);
  };

  const handleSaveRequirement = (reqId, newText) => {
    setRequirements(prev => prev.map(req => 
      req.id === reqId ? { ...req, text: newText, confidence: 1.0, editable: false } : req
    ));
    setEditingRequirement(null);
  };

  const handleCancelEdit = () => {
    setEditingRequirement(null);
  };

  // Handle evaluation and save to localStorage
  const handleEvaluate = () => {
    setCurrentStep(3);
    
    // Create RFP object
    const newRfp = {
      rfp_id: `RFP-${Date.now()}`,
      title: rfpMetadata.title,
      issuer: rfpMetadata.issuer,
      issue_date: new Date().toISOString().split('T')[0],
      submission_deadline: rfpMetadata.deadline,
      status: 'evaluated',
      requirements: requirements.map((req, index) => ({
        req_id: `REQ-${String(index + 1).padStart(3, '0')}`,
        description: req.text,
        category: 'Technical',
        priority: req.confidence >= 0.9 ? 'high' : req.confidence >= 0.75 ? 'medium' : 'low'
      })),
      evaluation_result: {
        overall_score: Math.round(Math.random() * 20 + 75),
        recommendation: 'pursue',
        strengths: [
          'Strong technical capabilities',
          'Relevant past performance',
          'Comprehensive solution approach'
        ],
        gaps: [
          'Some requirements need clarification'
        ],
        requirement_matches: requirements.map((req, index) => ({
          req_id: `REQ-${String(index + 1).padStart(3, '0')}`,
          capability_id: `cap-${String(Math.floor(Math.random() * 5) + 1).padStart(3, '0')}`,
          capability_name: ['Artificial Intelligence & Machine Learning', 'Cloud Computing & Migration', 'Cybersecurity & Zero Trust', 'Digital Transformation Strategy', 'Data Analytics & Management'][Math.floor(Math.random() * 5)],
          match_score: Math.round(Math.random() * 30 + 70),
          gap_description: req.confidence < 0.75 ? 'Requires additional clarification' : ''
        }))
      }
    };
    
    // Save to localStorage
    const existingRfps = JSON.parse(localStorage.getItem('uploadedRfps') || '[]');
    existingRfps.push(newRfp);
    localStorage.setItem('uploadedRfps', JSON.stringify(existingRfps));
    localStorage.setItem('latestRfpId', newRfp.rfp_id);
    
    setTimeout(() => {
      window.location.href = '/evaluation';
    }, 500);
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
      marginBottom: '3rem',
      maxWidth: '36rem',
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
    },
    uploadArea: {
      border: '2px dashed #374151',
      borderRadius: '0.5rem',
      padding: '2rem',
      textAlign: 'center',
      marginBottom: '1.5rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    uploadAreaDragging: {
      borderColor: '#22d3ee',
      backgroundColor: 'rgba(34, 211, 238, 0.1)',
    },
    uploadText: {
      color: '#9ca3af',
      marginBottom: '1rem',
    },
    fileInfo: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: '1rem',
    },
    fileName: {
      color: '#d1d5db',
      marginLeft: '0.5rem',
    },
    button: {
      backgroundColor: '#22d3ee', // cyan-500
      color: '#000000',
      fontWeight: '500',
      padding: '0.625rem 1.25rem',
      borderRadius: '0.25rem',
      cursor: 'pointer',
      border: 'none',
      marginRight: '1rem',
    },
    buttonDisabled: {
      backgroundColor: '#374151',
      color: '#6b7280',
      cursor: 'not-allowed',
    },
    buttonHover: {
      backgroundColor: '#67e8f9', // cyan-400
    },
    textArea: {
      width: '100%',
      minHeight: '200px',
      backgroundColor: '#111827',
      color: '#d1d5db',
      border: '1px solid #374151',
      borderRadius: '0.25rem',
      padding: '0.75rem',
      marginBottom: '1.5rem',
      fontFamily: 'monospace',
    },
    requirementsList: {
      listStyleType: 'none',
      padding: 0,
    },
    requirementItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem',
      borderBottom: '1px solid #374151',
      color: '#d1d5db',
    },
    confidenceTag: {
      backgroundColor: '#065f46', // green-800
      color: '#d1fae5', // green-100
      padding: '0.25rem 0.5rem',
      borderRadius: '0.25rem',
      fontSize: '0.75rem',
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
    },
    hidden: {
      display: 'none',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Upload <span style={styles.titleSpan}>RFP</span></h2>
        <p style={styles.subtitle}>
          Upload a Request for Proposal document to analyze requirements and match against capabilities.
        </p>
        
        {/* Step indicators */}
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '600px', margin: '0 auto 2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ 
              width: '30px', 
              height: '30px', 
              borderRadius: '50%', 
              backgroundColor: currentStep >= 1 ? '#22d3ee' : '#374151',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000000',
              fontWeight: 'bold'
            }}>1</div>
            <span style={{ color: currentStep >= 1 ? '#d1d5db' : '#6b7280', fontSize: '0.75rem', marginTop: '0.5rem' }}>Upload</span>
          </div>
          
          <div style={{ flex: 1, height: '2px', backgroundColor: '#374151', alignSelf: 'center', margin: '0 0.5rem' }}>
            <div style={{ 
              height: '100%', 
              backgroundColor: currentStep >= 2 ? '#22d3ee' : '#374151',
              width: currentStep >= 2 ? '100%' : '0%',
              transition: 'width 0.5s'
            }}></div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ 
              width: '30px', 
              height: '30px', 
              borderRadius: '50%', 
              backgroundColor: currentStep >= 2 ? '#22d3ee' : '#374151',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000000',
              fontWeight: 'bold'
            }}>2</div>
            <span style={{ color: currentStep >= 2 ? '#d1d5db' : '#6b7280', fontSize: '0.75rem', marginTop: '0.5rem' }}>Extract</span>
          </div>
          
          <div style={{ flex: 1, height: '2px', backgroundColor: '#374151', alignSelf: 'center', margin: '0 0.5rem' }}>
            <div style={{ 
              height: '100%', 
              backgroundColor: currentStep >= 3 ? '#22d3ee' : '#374151',
              width: currentStep >= 3 ? '100%' : '0%',
              transition: 'width 0.5s'
            }}></div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ 
              width: '30px', 
              height: '30px', 
              borderRadius: '50%', 
              backgroundColor: currentStep >= 3 ? '#22d3ee' : '#374151',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000000',
              fontWeight: 'bold'
            }}>3</div>
            <span style={{ color: currentStep >= 3 ? '#d1d5db' : '#6b7280', fontSize: '0.75rem', marginTop: '0.5rem' }}>Evaluate</span>
          </div>
        </div>
      </div>
      
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Upload Document</h3>
        <div 
          style={{
            ...styles.uploadArea,
            ...(isDragging ? styles.uploadAreaDragging : {})
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <p style={styles.uploadText}>Drag and drop a file here, or click to browse</p>
          <p style={{...styles.uploadText, fontSize: '0.875rem', marginTop: '0.5rem'}}>Supported formats: PDF, Word (.doc, .docx), Text (.txt)</p>
          
          <label htmlFor="file-upload">
            <div 
              style={{...styles.button, width: '180px', marginTop: '1rem'}}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#67e8f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22d3ee'}
            >
              Select File
            </div>
          </label>
          <input 
            id="file-upload" 
            type="file" 
            accept=".pdf,.doc,.docx,.txt" 
            onChange={handleFileChange} 
            style={styles.hidden}
          />
          
          {file && (
            <div style={{...styles.fileInfo, marginTop: '1rem'}}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="#22d3ee">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
              </svg>
              <span style={styles.fileName}>{file.name}</span>
            </div>
          )}
        </div>
        
        {file && !uploadComplete && (
          <button 
            onClick={handleUpload}
            disabled={isUploading}
            style={{
              ...styles.button,
              width: '100%',
              marginTop: '1rem',
              ...(isUploading ? styles.buttonDisabled : {})
            }}
            onMouseEnter={(e) => {
              if (!isUploading) e.currentTarget.style.backgroundColor = '#67e8f9';
            }}
            onMouseLeave={(e) => {
              if (!isUploading) e.currentTarget.style.backgroundColor = '#22d3ee';
            }}
          >
            {isUploading ? 'Processing...' : 'Upload & Process'}
          </button>
        )}
        
        {isUploading && (
          <div style={{marginTop: '1.5rem'}}>
            <h4 style={{color: '#d1d5db', marginBottom: '1rem'}}>Extracting Document Sections:</h4>
            <div style={{backgroundColor: '#111827', padding: '1rem', borderRadius: '0.25rem'}}>
              {extractionProgress.map((section, index) => (
                <div key={index} style={{display: 'flex', alignItems: 'center', marginBottom: '0.5rem'}}>
                  <svg style={{marginRight: '0.5rem'}} width="16" height="16" viewBox="0 0 20 20" fill="#22d3ee">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span style={{color: '#10b981'}}>{section}</span>
                </div>
              ))}
              {currentSection && (
                <div style={{display: 'flex', alignItems: 'center'}}>
                  <div style={{marginRight: '0.5rem', width: '16px', height: '16px', border: '2px solid #22d3ee', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
                  <span style={{color: '#22d3ee'}}>{currentSection}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {uploadComplete && (
        <>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Extracted Text</h3>
            <textarea 
              style={styles.textArea} 
              value={extractedText} 
              readOnly 
            />
          </div>
          
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Identified Requirements</h3>
            <p style={{color: '#9ca3af', marginBottom: '1rem', fontSize: '0.875rem'}}>Review extracted requirements. Click on low-confidence items to edit them.</p>
            <ul style={styles.requirementsList}>
              {requirements.map(req => (
                <li key={req.id} style={styles.requirementItem}>
                  {editingRequirement === req.id ? (
                    <div style={{flex: 1, display: 'flex', gap: '0.5rem'}}>
                      <input 
                        type="text"
                        defaultValue={req.text}
                        id={`edit-${req.id}`}
                        style={{
                          flex: 1,
                          backgroundColor: '#111827',
                          color: '#d1d5db',
                          border: '1px solid #374151',
                          borderRadius: '0.25rem',
                          padding: '0.5rem'
                        }}
                      />
                      <button 
                        onClick={() => {
                          const input = document.getElementById(`edit-${req.id}`);
                          handleSaveRequirement(req.id, input.value);
                        }}
                        style={{...styles.button, padding: '0.5rem 1rem'}}
                      >
                        Save
                      </button>
                      <button 
                        onClick={handleCancelEdit}
                        style={{...styles.button, backgroundColor: '#374151', padding: '0.5rem 1rem'}}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <span style={{flex: 1, cursor: req.confidence < 0.75 ? 'pointer' : 'default'}} onClick={() => req.confidence < 0.75 && handleEditRequirement(req.id)}>
                        {req.text}
                        {req.confidence < 0.75 && <span style={{marginLeft: '0.5rem', color: '#22d3ee', fontSize: '0.75rem'}}>(click to edit)</span>}
                      </span>
                      <span style={{
                        ...styles.confidenceTag,
                        backgroundColor: req.confidence >= 0.9 ? '#065f46' : req.confidence >= 0.75 ? '#854d0e' : '#7f1d1d',
                        color: req.confidence >= 0.9 ? '#d1fae5' : req.confidence >= 0.75 ? '#fef3c7' : '#fee2e2'
                      }}>
                        {Math.round(req.confidence * 100)}% confidence
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <div style={{marginTop: '1.5rem'}}>
              <button 
                onClick={handleEvaluate}
                style={{...styles.button, width: '100%'}}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#67e8f9'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22d3ee'}
              >
                Evaluate Against Capabilities
              </button>
            </div>
          </div>
        </>
      )}
      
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