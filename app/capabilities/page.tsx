'use client';

export default function CapabilitiesPage() {
  // Navigation function
  const navigateToPage = (path) => {
    window.location.href = path;
  };

  // Sample capabilities data
  const capabilities = [
    {
      name: "Artificial Intelligence & Machine Learning",
      description: "Advanced AI solutions for complex data analysis, pattern recognition, and automated decision-making systems.",
      tags: ["Natural Language Processing", "Computer Vision", "Predictive Analytics", "Neural Networks"]
    },
    {
      name: "Cloud Engineering & Migration",
      description: "Enterprise-grade cloud architecture, migration strategies, and managed services across major platforms.",
      tags: ["AWS", "Azure", "GCP", "Hybrid Cloud", "Cloud Security"]
    },
    {
      name: "Cybersecurity",
      description: "Comprehensive security solutions including threat detection, vulnerability management, and security operations.",
      tags: ["Zero Trust", "Threat Intelligence", "Security Operations", "Compliance"]
    },
    {
      name: "Digital Transformation",
      description: "End-to-end digital strategy and implementation services to modernize operations and customer experiences.",
      tags: ["Process Automation", "Digital Strategy", "Customer Experience", "Agile Delivery"]
    },
    {
      name: "Data Analytics & Engineering",
      description: "Data pipeline development, analytics platforms, and insights generation for data-driven decision making.",
      tags: ["Big Data", "Data Visualization", "ETL", "Business Intelligence"]
    },
    {
      name: "Systems Engineering",
      description: "Complex systems design, integration, and lifecycle management for mission-critical applications.",
      tags: ["Requirements Engineering", "System Architecture", "Integration", "Testing"]
    }
  ];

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
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(1, 1fr)',
      gap: '2rem',
    },
    card: {
      background: 'linear-gradient(to bottom right, #111827, #000000)',
      padding: '1.5rem',
      borderRadius: '0.5rem',
      border: '1px solid #1f2937',
      transition: 'all 0.3s',
    },
    cardHover: {
      borderColor: '#22d3ee',
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#ffffff',
      marginBottom: '0.75rem',
    },
    cardText: {
      color: '#9ca3af', // gray-400
      marginBottom: '1rem',
    },
    tagContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
    },
    tag: {
      backgroundColor: '#1f2937', // gray-800
      color: '#22d3ee', // cyan-400
      fontSize: '0.75rem',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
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

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Our <span style={styles.titleSpan}>Capabilities</span></h2>
        <p style={styles.subtitle}>
          Explore Booz Allen Hamilton's core capabilities and expertise areas.
        </p>
      </div>
      
      <div style={styles.grid}>
        {capabilities.map((capability, index) => (
          <div 
            key={index} 
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#22d3ee';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1f2937';
            }}
          >
            <h3 style={styles.cardTitle}>{capability.name}</h3>
            <p style={styles.cardText}>{capability.description}</p>
            <div style={styles.tagContainer}>
              {capability.tags.map((tag, tagIndex) => (
                <span key={tagIndex} style={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      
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
