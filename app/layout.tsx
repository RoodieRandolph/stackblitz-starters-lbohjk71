'use client';

import './globals.css';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  // Inline styles for layout
  const styles = {
    html: {
      height: '100%',
    },
    body: {
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      margin: 0,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
    header: {
      borderBottom: '1px solid #1f2937',
      padding: '1rem 1.5rem',
    },
    headerContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    headerTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#ffffff',
    },
    navContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    nav: {
      display: 'flex',
      gap: '1.5rem',
    },
    navLink: {
      color: '#9ca3af',
      textDecoration: 'none',
      fontSize: '0.875rem',
      fontWeight: '500',
      padding: '0.5rem 0',
      transition: 'color 0.2s',
    },
    navLinkActive: {
      color: '#22d3ee',
      borderBottom: '2px solid #22d3ee',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none',
    },
    logoText: {
      marginLeft: '0.5rem',
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#ffffff',
    },
    footer: {
      borderTop: '1px solid #1f2937',
      padding: '1.5rem',
      marginTop: '3rem',
    },
    footerContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
      textAlign: 'center',
      color: '#6b7280',
    },
  };

  return (
    <html lang="en" style={styles.html}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>RFP Evaluator - Booz Allen Hamilton</title>
      </head>
      <body style={styles.body}>
        {/* Header with black background and white text */}
        <header style={styles.header}>
          <div style={styles.headerContainer}>
            <div style={styles.navContainer}>
              <a href="/" style={styles.logo}>
                <span style={styles.logoText}>Booz Allen Hamilton</span>
              </a>
              
              <nav style={styles.nav}>
                <a 
                  href="/" 
                  style={{
                    ...styles.navLink,
                    ...(pathname === '/' ? styles.navLinkActive : {})
                  }}
                >
                  Home
                </a>
                <a 
                  href="/rfps" 
                  style={{
                    ...styles.navLink,
                    ...(pathname === '/rfps' ? styles.navLinkActive : {})
                  }}
                >
                  Upload RFP
                </a>
                <a 
                  href="/capabilities" 
                  style={{
                    ...styles.navLink,
                    ...(pathname === '/capabilities' ? styles.navLinkActive : {})
                  }}
                >
                  Capabilities
                </a>
                <a 
                  href="/evaluation" 
                  style={{
                    ...styles.navLink,
                    ...(pathname === '/evaluation' ? styles.navLinkActive : {})
                  }}
                >
                  Evaluation
                </a>
              </nav>
            </div>
          </div>
        </header>

        {/* Main content */}
        {children}

        {/* Footer */}
        <footer style={styles.footer}>
          <div style={styles.footerContainer}>
            <p>© 2026 Booz Allen Hamilton | RFP Evaluator</p>
          </div>
        </footer>
      </body>
    </html>
  );
}