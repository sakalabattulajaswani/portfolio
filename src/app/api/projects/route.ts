import { NextResponse } from 'next/server';

const projects = [
  {
    id: 1,
    title: 'Project 1',
    description: 'Online Payment fraud detection using machine learning',
    details: 'Developed a Python-based machine learning system to detect fraud online payment transactions. Implemented and compared algorithms such as Logistic Regression, Random Forest, and XGBoost for accurate fraud prediction. Utilized libraries including Scikit-learn, Pandas, and Numpy for data preprocessing, model training, and evaluation. Achieved improved detection accuracy through feature engineering and performance tuning.'
  },
  {
    id: 2,
    title: 'Project 2',
    description: 'Food freshness and safety Assessment using Attention Enhanced CNN',
    details: 'This project develops an AI-based system for food freshness and safety assessment using attention-enhanced CNNs to analyze food images. The model detects spoilage indicators such as classifies food as Fresh, Borderline, or Not Fresh. Class Activation Map (CAM) heatmaps highlight critical regions influencing the decision for better transparency.'
  }
];

export async function GET() {
  return NextResponse.json(projects);
}