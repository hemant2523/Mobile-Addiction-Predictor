# 🌿 Digital Detox: AI-Powered Behavioral Analysis

Digital Detox is a state-of-the-art, full-stack platform designed to analyze mobile usage patterns and predict addiction risk levels using **Artificial Neural Networks (ANN)**. By leveraging behavioral data, the application provides users with a comprehensive "Addiction Intensity Score" and actionable recommendations to reclaim their focus and improve digital well-being.

---

## 🎯 Project Aim
The primary aim of Digital Detox is to bridge the gap between abstract awareness and concrete data. Many users are aware they spend "too much time" on their devices but lack a quantitative understanding of how their specific habits (screen time vs. sleep vs. unlocks) correlate with addiction risk. This project aims to provide an intelligent, data-driven mirror to help users evaluate and optimize their relationship with technology.

## 🚀 Key Objectives
- **Behavioral Quantification**: Transform raw usage metrics (hours and counts) into a standardized risk profile.
- **Predictive Modeling**: Utilize a Multi-Layer Perceptron (MLP) Neural Network to identify complex correlations that simple threshold-based logic might miss.
- **Actionable Insights**: Go beyond "results" by providing personalized, tiered recommendations based on the predicted risk level.
- **Modern User Experience**: Deliver high-end "Glassmorphism" aesthetics to make digital wellness data engaging and easy to digest.
- **Scalable Architecture**: Implement a decoupled Frontend/Backend architecture for high performance and modular development.

---

## 🛠️ Technology Stack

### **Frontend: Modern UI/UX Layer**
- **React.js (Vite)**: For a lightning-fast, reactive user interface.
- **Framer Motion**: Powering smooth micro-animations and state transitions.
- **Recharts**: Interactive data visualization showing usage metrics in real-time.
- **Lucide React**: Premium iconography for balanced visual hierarchy.
- **Vanilla CSS (Glassmorphism)**: Custom-built design system featuring translucent backgrounds, vibrant gradients, and premium typography.

### **Backend: High-Performance Intelligence**
- **FastAPI**: A modern, asynchronous Python framework for high-concurrency requests.
- **Pydantic**: Robust data validation ensuring input integrity before inference.
- **Pickle Integration**: Seamlessly loading trained ML assets (Model, Scaler, Map) for real-time predictions.

### **Machine Learning: Neural Architecture**
- **Scikit-Learn (MLPClassifier)**: An Artificial Neural Network with hidden layers (64, 32, 16 neurons) used to learn behavioral patterns.
- **Data Normalization**: Utilizing `StandardScaler` to ensure all features (from 0-12 hours to 0-500 unlocks) are weighted correctly by the model.
- **Synthetic Data Engineering**: A custom-built data generation script that simulates realistic user personas for model training.

---

## 📊 How It Works: The Analysis Pipeline

1. **Information Capture**: The user adjusts 5 core sliders representing their daily habits.
   - **Screen Time**: Total hours spent on device per day.
   - **Unlocks**: Frequency of phone checks (indicates compulsion).
   - **Social Media**: High-dopamine usage duration.
   - **Gaming Time**: Immersive entertainment duration.
   - **Sleep Duration**: Crucial health metric (inverse correlation with addiction).
2. **Standardization**: Inputs are sent to the FastAPI backend, where they are transformed using the saved `StandardScaler`.
3. **ANN Inference**: The Neural Network processes the scaled features to predict one of three risk levels: **LOW**, **MODERATE**, or **HIGH**.
4. **Scoring Logic**: A heuristic "Addiction Score" (0-100) is calculated based on weighted norms to give the user a finer sense of their standing.
5. **Response Delivery**: The results are displayed with dynamic colors, animations, and tailored advice.

---

## ⚙️ Setup & Execution

### **Prerequisites**
- Node.js (Latest LTS)
- Python 3.9+

### **One-Step Installation**
From the root directory, run:
```bash
npm run install-all
```
*This installs both frontend and backend dependencies.*

### **Launch the Ecosystem**
Start both the React development server and the FastAPI backend simultaneously:
```bash
npm run dev
```

### **Individual Scripts**
- **Generate Data**: `python scripts/generate_data.py`
- **Train Model**: `python scripts/train_model.py`
- **Test Backend**: `python scripts/test_model.py`

---

## 📜 License
This project is licensed under the ISC License. Created for digital wellness and educational purposes.
