import React from 'react';
import LevelCard from './components/page-javascript/LevelCard';

const levels = [
  { image: 'photo1.jpg', title: 'Level 1: Basics', description: 'Learn JavaScript in the easiest way', link: 'level1' },
  { image: 'photo2.jpg', title: 'Level 2: Intermediate', description: 'You are in the middle point', link: 'level2' },
  { image: 'photo3.jpg', title: 'Level 3: Advanced', description: 'For complex tasks', link: '/level3' },
  { image: 'photo4.jpg', title: 'JavaScript Quizzes', description: 'Test your skills', link: '/quiz-javascript/index.html' }
];

function App() {
  return (
    <div className="App">
      <h1>Learn JavaScript</h1>
      <h2>Master JavaScript with our HSJ</h2>
      <div className="container">
        {levels.map((level, index) => (
          <LevelCard 
            key={index} 
            image={level.image} 
            title={level.title} 
            description={level.description} 
            link={level.link} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;
