import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 Are you interested in coding? (yes / no)" }
  ]);
  const [recommendation, setRecommendation] = useState(null);

  const handleSend = () => {
    const answer = input.trim().toLowerCase();
    if (!answer) return;

    const userMsg = { sender: "user", text: answer };
    let botMsg = null;

    if (step === 0) {
      if (answer === "yes") {
        botMsg = {
          sender: "bot",
          text: "Great! 👍 Do you enjoy logic and problem solving? (yes / no)"
        };
        setStep(1);
      } else {
        botMsg = {
          sender: "bot",
          text: "No worries 😊 Are you interested in data and numbers? (yes / no)"
        };
        setStep(2);
      }
    } else if (step === 1) {
      setRecommendation(
        answer === "yes"
          ? { course: "Web Development 🌐", price: "₹12,999" }
          : { course: "UI / Frontend Development 🎨", price: "₹9,999" }
      );
      setStep(3);
    } else if (step === 2) {
      setRecommendation(
        answer === "yes"
          ? { course: "Data Science 📊", price: "₹14,999" }
          : { course: "Cloud Computing ☁️", price: "₹11,999" }
      );
      setStep(3);
    }

    setMessages([...messages, userMsg, botMsg].filter(Boolean));
    setInput("");
  };

  return (
    <div className="App">
      <div className="card">
        <h1>Iron Lady AI Assistant 🤖</h1>
        <p className="subtitle">
          Answer a few questions to get the right learning path.
        </p>

        <div className="chat-box">
          {messages.map((msg, i) => (
            <div key={i} className={`chat ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
        </div>

        {recommendation ? (
          <div className="result">
            <h2>🎯 Recommended Course</h2>
            <p className="course">{recommendation.course}</p>
            <p className="price">💰 {recommendation.price}</p>
            <button
              className="enroll-btn"
              onClick={() => alert("🎉 Enrollment successful!")}
            >
              Enroll Now
            </button>
          </div>
        ) : (
          <div className="input-box">
            <input
              type="text"
              placeholder="Type yes or no..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
