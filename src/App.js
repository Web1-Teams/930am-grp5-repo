import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Card from "./components/Omar-CSSPage/Card";
import Header from "./components/Omar-CSSPage/Header";
import Quiz from "./components/Sofyan-css-quiz/Quiz";
import ResultPage from "./components/Sofyan-css-quiz/Result";
import "./omar.css";

const cardData = [
  {
    imgSrc: "p.webp",
    altText: "Level 1: Basics",
    title: "Level 1: Basics",
    description: "Learn the fundamentals of CSS",
    link: "https://www.w3schools.com/css/",
    buttonText: "Start Learning",
    buttonClass: "level1",
  },
  {
    imgSrc: "y.jpeg",
    altText: "Level 2: Intermediate",
    title: "Level 2: Intermediate",
    description: "Advance your CSS skills",
    link: "https://www.w3schools.com/css/css3_flexbox.asp",
    buttonText: "Continue Learning",
    buttonClass: "level2",
  },
  {
    imgSrc: "r.webp",
    altText: "Level 3: Advanced",
    title: "Level 3: Advanced",
    description: "Master advanced CSS techniques",
    link: "https://www.w3schools.com/css/css_grid.asp",
    buttonText: "Master CSS",
    buttonClass: "level3",
  },
  {
    imgSrc: "tyutyu.jpg",
    altText: "CSS Quizzes",
    title: "CSS Quizzes",
    description: "Test your CSS knowledge",
    link: "/quiz", 
    buttonText: "Take Quiz",
    buttonClass: "quiz",
  },
];

const questions = [
  { question: "What does CSS stand for?", answers: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correct: 0 },
  { question: "Which property is used to change the background color?", answers: ["background", "bgcolor", "color", "background-color"], correct: 3 },
  { question: "How do you add a border to an element in CSS?", answers: ["border-style", "border", "border-width", "outline"], correct: 1 },
  { question: "Which property is used to change the text color?", answers: ["font-color", "text-color", "color", "text-style"], correct: 2 },
  { question: "How do you apply a CSS rule to an element with a specific ID?", answers: ["#id", ".id", "id:", "element-id"], correct: 0 },
  { question: "What does the 'z-index' property control?", answers: ["Transparency", "Layer order", "Font size", "Position"], correct: 1 },
  { question: "Which property is used to change the font size?", answers: ["font-weight", "text-size", "font-style", "font-size"], correct: 3 },
  { question: "What is the default position value in CSS?", answers: ["relative", "absolute", "static", "fixed"], correct: 2 },
  { question: "How do you make text bold in CSS?", answers: ["font-style: bold;", "font-weight: bold;", "text-bold: true;", "text-style: bold;"], correct: 1 },
  { question: "Which property is used to align text in CSS?", answers: ["text-align", "align", "text-position", "align-text"], correct: 0 },
  { question: "What does the 'flexbox' model help with in CSS?", answers: ["Positioning elements", "Creating grids", "Aligning items", "Creating backgrounds"], correct: 2 },
  { question: "Which property is used to define the width of an element?", answers: ["width", "size", "element-width", "height"], correct: 0 },
  { question: "What is the purpose of the 'display' property?", answers: ["To hide an element", "To specify how an element should be displayed", "To set the width", "To set the height"], correct: 1 },
  { question: "How can you apply a style to all <p> elements in a document?", answers: ["p {}", "p()", "all p", "p:all"], correct: 0 },
  { question: "What is the correct CSS syntax to center a block-level element?", answers: ["margin: 0 auto;", "align: center;", "center: true;", "display: center;"], correct: 0 },
  { question: "How can you add comments in CSS?", answers: ["// comment", "<!-- comment -->", "/* comment */", "comment: true;"], correct: 2 },
  { question: "Which property is used to create a shadow for text?", answers: ["text-shadow", "box-shadow", "shadow", "none"], correct: 0 },
  { question: "Which property is used to add space between elements in a flex container?", answers: ["padding", "gap", "space", "margin"], correct: 1 },
  { question: "How do you apply a background image in CSS?", answers: ["background: url(image.jpg);", "image-background: url(image.jpg);", "background-image: image.jpg;", "bg: url(image.jpg);"], correct: 0 },
  { question: "Which value is used to make an element invisible but still occupy space?", answers: ["hidden", "opacity: 0;", "visibility: hidden;", "display: none;"], correct: 2 },
  { question: "How can you make a website mobile-responsive?", answers: ["Using media queries", "Setting viewport", "Using % for dimensions", "All of the above"], correct: 3 },
];

function Result() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Your Quiz Results</h2>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

function App() {
  return (
    <Router>
      {   }
      <Header />

      {    }
      <Routes>
        {     }
        <Route
          path="/"
          element={
            <div className="cards">
              {cardData.map((card, index) => (
                <Card
                  key={index}
                  imgSrc={card.imgSrc}
                  altText={card.altText}
                  title={card.title}
                  description={card.description}
                  link={card.link}
                  buttonText={card.buttonText}
                  buttonClass={card.buttonClass}
                />
              ))}
            </div>
          }
        />
        {  }
        <Route path="/quiz" element={<Quiz questions={questions} />} />
        {   }
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;





