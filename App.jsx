import React, { useState, useEffect } from "react";

export default function App() {
  const defaultCards = [
    {
      question: "What is HTML?",
      answer: "HTML is used to create web pages."
    },
    {
      question: "What is CSS?",
      answer: "CSS is used for styling web pages."
    }
  ];

  const [cards, setCards] = useState(defaultCards);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [editing, setEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const savedCards = localStorage.getItem("flashcards");
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("flashcards", JSON.stringify(cards));
  }, [cards]);

  const nextCard = () => {
    setCurrent((prev) => (prev + 1) % cards.length);
    setShowAnswer(false);
  };

  const prevCard = () => {
    setCurrent((prev) => (prev - 1 + cards.length) % cards.length);
    setShowAnswer(false);
  };

  const addOrUpdateCard = () => {
    if (!question || !answer) return;

    if (editing) {
      const updated = [...cards];
      updated[current] = { question, answer };
      setCards(updated);
      setEditing(false);
    } else {
      setCards([...cards, { question, answer }]);
    }

    setQuestion("");
    setAnswer("");
  };

  const editCard = () => {
    setQuestion(cards[current].question);
    setAnswer(cards[current].answer);
    setEditing(true);
  };

  const deleteCard = () => {
    if (cards.length === 1) return;

    const updated = cards.filter((_, index) => index !== current);
    setCards(updated);
    setCurrent(0);
    setShowAnswer(false);
  };

  const markKnown = () => {
    setScore(score + 1);
    nextCard();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#111" : "#f3f4f6",
        color: darkMode ? "white" : "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px"
      }}
    >
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          width: "350px",
          textAlign: "center",
          color: "black",
          marginTop: "10px"
        }}
      >
        <h1>Flashcard Quiz App</h1>
        <p>Score: {score}</p>

        <h3>{cards[current].question}</h3>

        {showAnswer && <p>{cards[current].answer}</p>}

        <button onClick={() => setShowAnswer(!showAnswer)}>
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>

        <br /><br />

        <button onClick={prevCard}>Previous</button>
        <button onClick={nextCard} style={{ marginLeft: "10px" }}>
          Next
        </button>

        <br /><br />

        <button onClick={markKnown}>I Know This</button>

        <hr />

        <input
          type="text"
          placeholder="Enter question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <br /><br />

        <button onClick={addOrUpdateCard}>
          {editing ? "Update" : "Add"}
        </button>

        <button onClick={editCard} style={{ marginLeft: "10px" }}>
          Edit
        </button>

        <button onClick={deleteCard} style={{ marginLeft: "10px" }}>
          Delete
        </button>
      </div>
    </div>
  );
}