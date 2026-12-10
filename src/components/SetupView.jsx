import React from 'react';
import PeriodForm from './PeriodForm.jsx';
import RunningForm from './RunningForm.jsx';

export default function SetupView() {
  return (
    <div className="setup">
      <PeriodForm />
      <RunningForm />
    </div>
  );
}
