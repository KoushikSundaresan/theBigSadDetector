# The Big Sad Detector

A premium web application for student mental health assessment using Machine Learning.

## Features
- **Stress Level Prediction**: Uses a Random Forest Regressor to predict stress levels (0-10).
- **Depression Detection**: Uses a Random Forest Classifier with SMOTE to identify signs of depression.
- **Premium UI**: Modern dark mode with glassmorphism, built with Next.js and Vanilla CSS.
- **Self-Diagnosis Section**: Reflective questions for students to ponder their well-being.
- **Privacy-First**: No data is stored or collected.

## Tech Stack
- **Frontend**: Next.js 15+, React, TypeScript, Vanilla CSS.
- **Backend**: Python 3.9+, FastAPI, Scikit-Learn, Pandas, Joblib.
- **Deployment**: Optimized for Vercel.

## Local Development

### Prerequisites
- Node.js & npm
- Python 3.9+

### Setup
1. Install frontend dependencies:
   ```bash
   npm install
   ```
2. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment
This project is configured for Vercel. Simply connect your GitHub repository to Vercel and it will automatically detect the Next.js frontend and Python backend.
