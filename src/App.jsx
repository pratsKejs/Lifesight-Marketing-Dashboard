/**
 * Main Application Component
 * 
 * This is the root component that sets up the marketing dashboard.
 * It provides the MarketingContext to all child components and renders
 * the main layout including header, totals bar, table, and chart.
 */

import React from "react";
import { MarketingProvider } from "./context/MarketingContext";
import TotalsBar from "./components/TotalsBar";
import MarketingTable from "./components/MarketingTable";
import PerformanceChart from "./components/PerformanceChart";
import LifesightLogo from "./assets/lifesight-logo.svg";
import "./App.css";

function App() {
  return (
    <MarketingProvider>
      <div className="app-container">
        {/* Header with Lifesight branding */}
        <header className="app-header">
          <div className="header-content">
            <img src={LifesightLogo} alt="Lifesight" className="lifesight-logo" />
            <div className="header-text">
              <h1>Marketing Dashboard</h1>
              <p className="app-subtitle">Performance Analytics & Insights</p>
            </div>
          </div>
        </header>
        
        {/* Main content area */}
        <main className="app-main">
          <TotalsBar />
          <MarketingTable />
          <PerformanceChart />
        </main>
      </div>
    </MarketingProvider>
  );
}

export default App;
