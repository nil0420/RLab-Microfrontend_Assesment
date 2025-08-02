import React, { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import './index.css';

// Remote MFEs
const AccountOverview = React.lazy(() => import('mf1/AccountOverview'));
const TransactionDetails = React.lazy(() => import('mf2/TransactionHistory'));

// Remote UI Kit
const Navbar = React.lazy(() => import('ui-kit/Navbar'));
const Footer = React.lazy(() => import('ui-kit/Footer'));

function App() {
  return (
<>
{/* Remote Navbar */}
<ErrorBoundary fallback={<p>❌ Failed to load Navbar</p>}>
  <Suspense fallback={<p>Loading Navbar...</p>}>
    <Navbar />
  </Suspense>
</ErrorBoundary>

{/* Host Content */}
<div className="content-wrapper">
  <h1>🚀 Host App</h1>

  <ErrorBoundary fallback={<p>❌ Failed to load MF1</p>}>
    <Suspense fallback={<p>Loading Account Overview...</p>}>
      <AccountOverview />
    </Suspense>
  </ErrorBoundary>

  <hr className="divider" />

  <ErrorBoundary fallback={<p>❌ Failed to load MF2</p>}>
    <Suspense fallback={<p>Loading Transaction Details...</p>}>
      <TransactionDetails />
    </Suspense>
  </ErrorBoundary>
</div>

{/* Remote Footer */}
<ErrorBoundary fallback={<p>❌ Failed to load Footer</p>}>
  <Suspense fallback={<p>Loading Footer...</p>}>
    <Footer />
  </Suspense>
</ErrorBoundary>

</>
  );
}

export default App;
