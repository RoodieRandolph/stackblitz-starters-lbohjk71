'use client';

export default function Home() {
  // JavaScript navigation functions
  const navigateToPage = (path) => {
    window.location.href = path;
  };

  // Inline styles to ensure proper styling
  const styles = {
    heroSection: {
      background: 'linear-gradient(to right, #000000, #111827)',
      padding: '4rem 0',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
    },
    heroTitle: {
      fontSize: '3rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#ffffff',
    },
    heroSpan: {
      color: '#22d3ee', // cyan-400
    },
    heroText: {
      fontSize: '1.25rem',
      color: '#d1d5db', // gray-300
      maxWidth: '36rem',
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '3rem 1.5rem',
    },
    cardGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(1, 1fr)',
      gap: '2rem',
      marginBottom: '4rem',
    },
    card: {
      background: 'linear-gradient(to bottom right, #111827, #000000)',
      padding: '1.5rem',
      borderRadius: '0.5rem',
      border: '1px solid #1f2937',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s',
    },
    cardHover: {
      borderColor: '#22d3ee',
    },
    cardOverlay: {
      position: 'absolute',
      inset: '0',
      background: 'linear-gradient(to right, rgba(34, 211, 238, 0.1), transparent)',
      opacity: '0',
      transition: 'opacity 0.3s',
    },
    cardTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#ffffff',
      marginBottom: '1rem',
    },
    cardText: {
      color: '#9ca3af', // gray-400
      marginBottom: '1.5rem',
    },
    button: {
      display: 'inline-block',
      backgroundColor: '#22d3ee', // cyan-500
      color: '#000000',
      fontWeight: '500',
      padding: '0.625rem 1.25rem',
      borderRadius: '0.25rem',
      cursor: 'pointer',
      border: 'none',
    },
    buttonHover: {
      backgroundColor: '#67e8f9', // cyan-400
    },
    howItWorks: {
      background: 'linear-gradient(to bottom right, #111827, #000000)',
      padding: '2rem',
      borderRadius: '0.5rem',
      border: '1px solid #1f2937',
      position: 'relative',
      overflow: 'hidden',
    },
    howItWorksOverlay: {
      position: 'absolute',
      top: '0',
      right: '0',
      width: '33.333333%',
      height: '100%',
      background: 'linear-gradient(to left, rgba(34, 211, 238, 0.05), transparent)',
    },
    howItWorksTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#ffffff',
      marginBottom: '1.5rem',
      position: 'relative',
      zIndex: '10',
    },
    list: {
      listStyleType: 'decimal',
      paddingLeft: '1.25rem',
      color: '#d1d5db', // gray-300
      position: 'relative',
      zIndex: '10',
    },
    listItem: {
      paddingLeft: '0.5rem',
      marginBottom: '1rem',
    },
  };

  // Set grid layout for cards
  styles.cardGrid.gridTemplateColumns = 'repeat(3, 1fr)';

  return (
    <>
      {/* Hero section with cyan accent */}
      <div style={styles.heroSection}>
        <div style={styles.container}>
          <h2 style={styles.heroTitle}>RFP <span style={styles.heroSpan}>Evaluator</span></h2>
          <p style={styles.heroText}>
            Match requests for proposals against Booz Allen Hamilton's capabilities using intelligent analysis.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={styles.mainContent}>
        <div style={styles.cardGrid}>
          {/* Card 1 */}
          <div 
            style={{...styles.card, cursor: 'pointer'}}
            onClick={() => window.location.href = '/rfps'}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#22d3ee';
              if (e.currentTarget.querySelector('.overlay')) {
                e.currentTarget.querySelector('.overlay').style.opacity = '1';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1f2937';
              if (e.currentTarget.querySelector('.overlay')) {
                e.currentTarget.querySelector('.overlay').style.opacity = '0';
              }
            }}
          >
            <div className="overlay" style={styles.cardOverlay}></div>
            <h3 style={styles.cardTitle}>Upload RFP</h3>
            <p style={styles.cardText}>
              Upload a new RFP document to analyze its requirements and match against company capabilities.
            </p>
            <div 
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#67e8f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22d3ee'}
            >
              Upload RFP
            </div>
          </div>

          {/* Card 2 */}
          <div 
            style={{...styles.card, cursor: 'pointer'}}
            onClick={() => window.location.href = '/capabilities'}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#22d3ee';
              if (e.currentTarget.querySelector('.overlay')) {
                e.currentTarget.querySelector('.overlay').style.opacity = '1';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1f2937';
              if (e.currentTarget.querySelector('.overlay')) {
                e.currentTarget.querySelector('.overlay').style.opacity = '0';
              }
            }}
          >
            <div className="overlay" style={styles.cardOverlay}></div>
            <h3 style={styles.cardTitle}>View Capabilities</h3>
            <p style={styles.cardText}>
              Browse Booz Allen Hamilton's capabilities and expertise areas.
            </p>
            <div 
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#67e8f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22d3ee'}
            >
              View Capabilities
            </div>
          </div>

          {/* Card 3 */}
          <div 
            style={{...styles.card, cursor: 'pointer'}}
            onClick={() => window.location.href = '/evaluation'}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#22d3ee';
              if (e.currentTarget.querySelector('.overlay')) {
                e.currentTarget.querySelector('.overlay').style.opacity = '1';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1f2937';
              if (e.currentTarget.querySelector('.overlay')) {
                e.currentTarget.querySelector('.overlay').style.opacity = '0';
              }
            }}
          >
            <div className="overlay" style={styles.cardOverlay}></div>
            <h3 style={styles.cardTitle}>Evaluations</h3>
            <p style={styles.cardText}>
              View past RFP evaluations and their match scores.
            </p>
            <div 
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#67e8f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22d3ee'}
            >
              View Evaluations
            </div>
          </div>
        </div>

        {/* How It Works section with tech-inspired design */}
        <div style={styles.howItWorks}>
          <div style={styles.howItWorksOverlay}></div>
          <h3 style={styles.howItWorksTitle}>How It Works</h3>
          <ol style={styles.list}>
            <li style={styles.listItem}>Upload an RFP document (PDF or Word)</li>
            <li style={styles.listItem}>Review and confirm extracted requirements</li>
            <li style={styles.listItem}>System matches requirements against company capabilities</li>
            <li style={styles.listItem}>Review match results and capability gaps</li>
            <li style={styles.listItem}>Generate recommendation report</li>
          </ol>
        </div>
      </div>
    </>
  );
}
