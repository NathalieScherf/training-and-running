import React, { useState } from 'react';
import Field from './Field.jsx';
import { useApp } from '../state/AppContext.jsx';
import { validatePeriod } from '../domain/validation.js';

export default function PeriodForm() {
  const { period, dispatch } = useApp();
  const [values, setValues] = useState({
    lastPeriodStart: period?.lastPeriodStart ?? '',
    cycleLength: period?.cycleLength ?? 28,
    periodLength: period?.periodLength ?? 5,
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const set = (key) => (e) => {
    setSaved(false);
    setValues((v) => ({ ...v, [key]: e.target.value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validatePeriod(values);
    setErrors(found);
    if (Object.keys(found).length) return setSaved(false);
    dispatch({
      type: 'SET_PERIOD',
      payload: {
        lastPeriodStart: values.lastPeriodStart,
        cycleLength: Number(values.cycleLength),
        periodLength: Number(values.periodLength),
      },
    });
    setSaved(true);
  };

  return (
    <form onSubmit={submit} noValidate aria-labelledby="period-title">
      <h2 id="period-title">Your cycle</h2>
      <Field label="First day of last period" error={errors.lastPeriodStart}>
        <input type="date" value={values.lastPeriodStart} onChange={set('lastPeriodStart')} />
      </Field>
      <Field label="Average cycle length (days)" error={errors.cycleLength}>
        <input type="number" value={values.cycleLength} onChange={set('cycleLength')} />
      </Field>
      <Field label="Average period length (days)" error={errors.periodLength}>
        <input type="number" value={values.periodLength} onChange={set('periodLength')} />
      </Field>
      <button type="submit">Save cycle</button>
      {saved && <p role="status" className="saved">Cycle saved</p>}
    </form>
  );
}
