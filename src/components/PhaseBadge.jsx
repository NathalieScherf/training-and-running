import React from 'react';

export default function PhaseBadge({ phase }) {
  if (!phase) return null;
  return <span className={`phase-badge phase-${phase.id}`}>{phase.label}</span>;
}
