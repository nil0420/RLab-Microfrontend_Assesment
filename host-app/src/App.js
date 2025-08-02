import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
const AccountOverview = React.lazy(() => import('mf1/AccountOverview'));
const TransactionDetails = React.lazy(() => import('mf2/TransactionHistory'));
function App() {
    return (_jsxs("div", { style: { padding: '2rem', fontFamily: 'Arial' }, children: [_jsx("h1", { children: "\uD83D\uDE80 Host App" }), _jsx(ErrorBoundary, { fallback: _jsx("p", { children: "\u274C Failed to load MF1" }), children: _jsx(Suspense, { fallback: _jsx("p", { children: "Loading Account Overview..." }), children: _jsx(AccountOverview, {}) }) }), _jsx("hr", { style: { margin: '2rem 0' } }), _jsx(ErrorBoundary, { fallback: _jsx("p", { children: "\u274C Failed to load MF2" }), children: _jsx(Suspense, { fallback: _jsx("p", { children: "Loading Transaction Details..." }), children: _jsx(TransactionDetails, {}) }) })] }));
}
export default App;
