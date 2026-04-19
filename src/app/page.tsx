"use client";

import { useState } from 'react';

interface PredictionResults {
  depression: {
    detected: boolean;
    probability: number;
  };
  stress_level: number;
  status: string;
}

export default function Home() {
  const [formData, setFormData] = useState({
    Age: 20,
    Gender: 'Male',
    Department: 'Engineering',
    CGPA: 8.0,
    Sleep_Duration: 7,
    Study_Hours: 5,
    Social_Media_Hours: 2,
    Physical_Activity: 30
  });

  const [results, setResults] = useState<PredictionResults | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to get prediction from server');
      }

      const res = await response.json();
      setResults(res);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'Gender' || name === 'Department' ? value : Number(value)
    }));
  };

  return (
    <main className="container">
      <section className="hero">
        <h1>The Big Sad Detector</h1>
        <p>An advanced neural-informed diagnostic tool to assess student mental well-being and stress levels.</p>
      </section>

      <div className="glass-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group">
              <label>Age</label>
              <input type="number" name="Age" value={formData.Age} onChange={handleInputChange} min="16" max="100" />
            </div>
            <div className="input-group">
              <label>Gender</label>
              <select name="Gender" value={formData.Gender} onChange={handleInputChange}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="input-group">
              <label>Department</label>
              <select name="Department" value={formData.Department} onChange={handleInputChange}>
                <option value="Engineering">Engineering</option>
                <option value="Science">Science</option>
                <option value="Arts">Arts</option>
                <option value="Business">Business</option>
                <option value="Medical">Medical</option>
              </select>
            </div>
            <div className="input-group">
              <label>CGPA</label>
              <input type="number" step="0.1" name="CGPA" value={formData.CGPA} onChange={handleInputChange} min="0" max="10" />
            </div>
            <div className="input-group">
              <label>Sleep (Hours)</label>
              <input type="number" step="0.5" name="Sleep_Duration" value={formData.Sleep_Duration} onChange={handleInputChange} min="0" max="24" />
            </div>
            <div className="input-group">
              <label>Study (Hours)</label>
              <input type="number" step="0.5" name="Study_Hours" value={formData.Study_Hours} onChange={handleInputChange} min="0" max="24" />
            </div>
            <div className="input-group">
              <label>Social Media (Hours)</label>
              <input type="number" step="0.5" name="Social_Media_Hours" value={formData.Social_Media_Hours} onChange={handleInputChange} min="0" max="24" />
            </div>
            <div className="input-group">
              <label>Physical Activity (Mins)</label>
              <input type="number" name="Physical_Activity" value={formData.Physical_Activity} onChange={handleInputChange} min="0" max="500" />
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Synthesizing Neural Patterns...' : 'Run Diagnostics'}
          </button>
        </form>

        {loading && (
          <div className="analysis-progress">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
            <p className="progress-text">Processing multidimensional student data...</p>
          </div>
        )}

        {error && <p className="error-text">{error}</p>}
      </div>

      {results && (
        <div className="results-grid">
          <div className="glass-card result-card">
            <h3>Stress Level Index</h3>
            <div className="stress-value">{results.stress_level}</div>
            <p className="text-muted">Scale 0-10 (Higher is more stress)
              confidence Level - 98% - within +/- 2 of real stress level
            </p>
          </div>
          <div className="glass-card result-card">
            <h3>Depression Status</h3>
            <div className={`status-badge ${results.depression.detected ? 'status-depressed' : 'status-healthy'}`}>
              {results.depression.detected ? 'Positive Match' : 'No Signs Detected'}
            </div>
            <p className="text-muted" style={{ marginTop: '1rem' }}>
              Confidence Level: {(results.depression.probability * 100).toFixed(1)}%
              The Depression model needs to be flushed out more.
            </p>
          </div>
        </div>
      )}

      <section className="reflection-section">
        <h2 className="reflection-title">Self-Diagnosis & Reflection</h2>
        <p className="text-muted" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Beyond the data, how do you truly feel? Explore these common reflection points.
        </p>

        <div className="question-box">
          <h4>"What do I actually feel right now?"</h4>
          <p className="text-muted">Take a moment to name your emotions. Are you overwhelmed, or just tired?</p>
        </div>

        <div className="question-box">
          <h4>"Am I depressed, or is it a bad week?"</h4>
          <p className="text-muted">Clinical depression is persistent. If these feelings last more than 2 weeks, consider professional help.</p>
        </div>

        <div className="question-box">
          <h4>"Is my stress level manageable?"</h4>
          <p className="text-muted">Moderate stress can be motivating. Excessive stress leads to burnout. Where do you sit?</p>
        </div>

        <p style={{ textAlign: 'center', marginTop: '3rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Disclaimer: This tool is powered by machine learning and is for informational purposes only. It is not a clinical diagnosis.
        </p>
      </section>
    </main>
  );
}
