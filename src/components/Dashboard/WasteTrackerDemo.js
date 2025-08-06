import React from 'react';
import WasteTracker from './WasteTracker';
import { wasteData } from '../data/wasteData';

const WasteTrackerDemo = () => {
  return (
    <div className="waste-tracker-demo">
      <h2>Fridge Waste Tracker Demo</h2>
      <p>This is a demo of the food waste tracking chart component.</p>
      
      <WasteTracker 
        data={wasteData} 
        chartType="bar"
      />
      
      <div className="demo-info">
        <h3>Sample Data</h3>
        <p>This chart shows food waste over time with daily tracking.</p>
        <ul>
          <li>Bar chart format</li>
          <li>Daily tracking</li>
          <li>Customizable styling</li>
          <li>Interactive hover effects</li>
        </ul>
      </div>
    </div>
  );
};

export default WasteTrackerDemo;
