'use client';

import { useMemo, useState } from 'react';


function evaluateExpression(expression) {
  try {
    const normalized = expression.replace(/×/g, '*').replace(/÷/g, '/');

    if (!/^[0-9+\-*/.()\s]*$/.test(normalized)) {
      return 'Error';
    }

    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${normalized})`)();

    if (!Number.isFinite(result)) {
      return 'Error';
    }

    return Number(result.toFixed(10)).toString();
  } catch {
    return 'Error';
  }
}

export default function HomePage() {
  const [expression, setExpression] = useState('');

  const displayValue = useMemo(() => expression || '0', [expression]);

  const appendValue = (value) => {
    setExpression((prev) => prev + value);
  };

  const clearAll = () => setExpression('');

  const backspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    setExpression((prev) => evaluateExpression(prev));
  };

  return (
    <main style={styles.main}>
      <section style={styles.calculator}>
        <h1 style={styles.title}>Calculator</h1>
        <div style={styles.display}>{displayValue}</div>
        <div style={styles.grid}>
          <button style={styles.secondaryButton} onClick={clearAll}>AC</button>
          <button style={styles.secondaryButton} onClick={backspace}>⌫</button>
          <button style={styles.secondaryButton} onClick={() => appendValue('(')}>(</button>
          <button style={styles.secondaryButton} onClick={() => appendValue(')')}>)</button>

          {[7, 8, 9].map((num) => (
            <button key={num} style={styles.button} onClick={() => appendValue(String(num))}>{num}</button>
          ))}
          <button style={styles.operatorButton} onClick={() => appendValue('÷')}>÷</button>

          {[4, 5, 6].map((num) => (
            <button key={num} style={styles.button} onClick={() => appendValue(String(num))}>{num}</button>
          ))}
          <button style={styles.operatorButton} onClick={() => appendValue('×')}>×</button>

          {[1, 2, 3].map((num) => (
            <button key={num} style={styles.button} onClick={() => appendValue(String(num))}>{num}</button>
          ))}
          <button style={styles.operatorButton} onClick={() => appendValue('-')}>-</button>

          <button style={styles.button} onClick={() => appendValue('0')}>0</button>
          <button style={styles.button} onClick={() => appendValue('.')}>.</button>
          <button style={styles.equalsButton} onClick={calculate}>=</button>
          <button style={styles.operatorButton} onClick={() => appendValue('+')}>+</button>
        </div>
      </section>
    </main>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    background: 'linear-gradient(180deg, #f8fafc, #e2e8f0)',
    fontFamily: 'Inter, Arial, sans-serif',
    padding: '1rem',
  },
  calculator: {
    width: '100%',
    maxWidth: '360px',
    background: '#0f172a',
    borderRadius: '16px',
    padding: '1rem',
    boxShadow: '0 16px 36px rgba(2, 6, 23, 0.35)',
  },
  title: {
    color: '#e2e8f0',
    fontSize: '1.25rem',
    margin: '0 0 0.75rem 0',
  },
  display: {
    background: '#020617',
    color: '#f8fafc',
    borderRadius: '12px',
    minHeight: '64px',
    marginBottom: '0.75rem',
    padding: '0.75rem',
    fontSize: '1.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '0.5rem',
  },
  button: {
    border: 'none',
    borderRadius: '10px',
    minHeight: '48px',
    fontSize: '1.1rem',
    background: '#334155',
    color: '#f8fafc',
    cursor: 'pointer',
  },
  secondaryButton: {
    border: 'none',
    borderRadius: '10px',
    minHeight: '48px',
    fontSize: '1rem',
    background: '#475569',
    color: '#f8fafc',
    cursor: 'pointer',
  },
  operatorButton: {
    border: 'none',
    borderRadius: '10px',
    minHeight: '48px',
    fontSize: '1.2rem',
    background: '#f97316',
    color: '#fff',
    cursor: 'pointer',
  },
  equalsButton: {
    border: 'none',
    borderRadius: '10px',
    minHeight: '48px',
    fontSize: '1.2rem',
    background: '#22c55e',
    color: '#fff',
    cursor: 'pointer',
  },
};
