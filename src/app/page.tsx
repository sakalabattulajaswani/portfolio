'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [theme, setTheme] = useState('blue');

  const toggleTheme = () => {
    setTheme(theme === 'blue' ? 'green' : 'blue');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Sakalabattula Jaswani</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`px-4 py-2 rounded text-white ${theme === 'blue' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-green-500 hover:bg-green-600'}`}
            >
              Change Theme
            </button>
            <nav>
              <ul className="flex space-x-4">
                <li><a href="#about" className={`text-gray-700 hover:text-${theme}-500`}>About</a></li>
                <li><a href="#projects" className={`text-gray-700 hover:text-${theme}-500`}>Projects</a></li>
                <li><a href="#contact" className={`text-gray-700 hover:text-${theme}-500`}>Contact</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className={`bg-${theme}-500 text-white py-20`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h2>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <center>
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold mb-8 text-center">About Me</h3>
          <p className="text-xl">I am a final-year BTech student passionate about web development and artificial intelligence. I enjoy designing interactive 
            user interfaces, building backend APIs,
             and integrating AI to create smart and meaningful applications.
I have worked on projects involving machine learning, computer vision, and full-stack 
development, including an AI-based food freshness detection system. I am highly motivated, eager to learn, and excited to apply my skills in a professional environment.</p>
        </div>
        </center>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold mb-8 text-center">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded shadow">
              <h4 className="text-xl font-bold mb-4">Languages</h4>
              <ul className="list-disc list-inside">
                <li>Python</li>
                <li>Java</li>
                <li>C</li>
                <li>SQL</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="text-xl font-bold mb-4">Web</h4>
              <ul className="list-disc list-inside">
                <li>HTML</li>
                <li>CSS</li>
                <li>JS</li>
                <li>React</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="text-xl font-bold mb-4">ML/AI</h4>
              <ul className="list-disc list-inside">
                <li>CNN</li>
                <li>OpenCV</li>
                <li>Sklearn</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="text-xl font-bold mb-4">Tools</h4>
              <ul className="list-disc list-inside">
                <li>Git</li>
                <li>GitHub</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <center>
       {/* Projects */}
      <section id="projects" className="bg-gray-200 py-20">
        
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold mb-8 text-center">Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded shadow">
              <h4 className="text-xl font-bold mb-2">Project 1</h4>
              <p className="text-gray-700"><b>Online Payment fraud detection using machine learning</b></p>
              <p className="text-gray-700">Developed a Python-based machine learning system to detect fraud online payment transactions. Implemented and compared
                 algorithms such as Logistic Regression, Random Forest, and XGBoost for accurate fraud prediction. Utilized libraries including Scikit-learn, Pandas, and Numpy for data preprocessing, model training, 
and evalution. Achieved improved detection accuracy through feature engineering and performance tuning
</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="text-xl font-bold mb-2">Project 2</h4>
              <p className="text-gray-700"><b>Food freshness and safety Assessment using Attention Enhanced CNN</b></p>
              <p className="text-gray-700">This project develops an AI-based system for food freshness and safety assessment using attention-enhanced CNNs to analyze food images.
The model detects spoilage indicators such  classifies food as Fresh, Borderline, or Not Fresh.Class Activation Map (CAM) heatmaps highlight critical regions influencing the decision for better transparency.</p>
            </div>
          </div>
        </div> 
      </section>
      </center>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold mb-8 text-center">Contact Me</h3>
          <form className="max-w-md mx-auto">
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Name</label>
              <input type="text" className="w-full px-3 py-2 border rounded" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full px-3 py-2 border rounded" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea className="w-full px-3 py-2 border rounded" rows={4}></textarea>
            </div>
            <button type="submit" className={`bg-${theme}-500 text-white px-4 py-2 rounded hover:bg-${theme}-600`}>Send</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; jaswini sakalabattula All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
