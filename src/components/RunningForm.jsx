import React, { useState } from 'react';
import Field from './Field.jsx';
import { useApp } from '../state/AppContext.jsx';
import { EXPERIENCE_LEVELS, validateRunning } from '../domain/validation.js';

export default function RunningForm() {
  const { running, dispatch } = useApp();
  const [values, setValues] = useState({
    experience: running?.experience ?? '',
    runsPerWeek: running?.runsPerWeek ?? 3,
    weeklyKm: running?.weeklyKm ?? '',
    longestRunKm: running?.longestRunKm ?? '',
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const set = (key) => (e) => {
    setSaved(false);
    setValues((v) => ({ ...v, [key]: e.target.value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validateRunning(values);
    setErrors(found);
    if (Object.keys(found).length) return setSaved(false);
    dispatch({
      type: 'SET_RUNNING',
      payload: {
        experience: values.experience,
        runsPerWeek: Number(values.runsPerWeek),
        weeklyKm: Number(values.weeklyKm),
        longestRunKm: Number(values.longestRunKm),
      },
    });
    setSaved(true);
  };

  return (
    <form onSubmit={submit} noValidate aria-labelledby="running-title">
      <h2 id="running-title">Your running</h2>
      <Field label="Experience level" error={errors.experience}>
        <select value={values.experience} onChange={set('experience')}>
          <option value="">Select…</option>
          {EXPERIENCE_LEVELS.map((l) => (
            <option key={l} value={l}>{l[0].toUpperCase() + l.slice(1)}</option>
          ))}
        </select>
      </Field>
      <Field label="Runs per week" error={errors.runsPerWeek}>
        <input type="number" value={values.runsPerWeek} onChange={set('runsPerWeek')} />
      </Field>
      <Field label="Current weekly distance (km)" error={errors.weeklyKm}>
        <input type="number" value={values.weeklyKm} onChange={set('weeklyKm')} />
      </Field>
      <Field label="Longest recent run (km)" error={errors.longestRunKm}>
        <input type="number" value={values.longestRunKm} onChange={set('longestRunKm')} />
      </Field>
      <button type="submit">Save running</button>
      {saved && <p role="status" className="saved">Running saved</p>}
    </form>
  );
}
