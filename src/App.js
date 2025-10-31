import { useState, useEffect } from "react";
import "./App.css";
import { auth, googleProvider } from "./firebase";
import { signInWithPopup } from "firebase/auth";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  // Initialize AOS once (smooth scroll animation)
  useEffect(() => {
    AOS.init({
      duration: 800,          
      once: true,            
      easing: "ease-in-out-sine",
      offset: 80,             // trigger offset for earlier animation start
    });

    // Optional: refresh AOS on content change
    window.addEventListener("load", AOS.refresh);
    return () => window.removeEventListener("load", AOS.refresh);
  }, []);

  // Placeholders typing effect
  const placeholders = [
    "Start here with any command...",
    "Write your basic prompts...",
    "Act as a creative writer...",
  ];

  const [placeholder, setPlaceholder] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  // Typing animation logic
  useEffect(() => {
    const current = placeholders[index];
    let timeout;

    if (forward) {
      if (subIndex < current.length) {
        timeout = setTimeout(() => {
          setSubIndex(subIndex + 1);
          setPlaceholder(current.substring(0, subIndex + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setForward(false), 1500);
      }
    } else {
      if (subIndex > 0) {
        timeout = setTimeout(() => {
          setSubIndex(subIndex - 1);
          setPlaceholder(current.substring(0, subIndex - 1));
        }, 50);
      } else {
        setForward(true);
        setIndex((prev) => (prev + 1) % placeholders.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [subIndex, forward, index, placeholders]);

  // Google Sign-in handler
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Signed in user:", result.user);
      alert(`Welcome ${result.user.displayName}`);
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      alert("Sign in failed. Please try again.");
    }
  };

  // Handle submission
  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      setResponse(data.reply);
    } catch (error) {
      console.error("Error:", error);
      setResponse("⚠️ Error generating prompt.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4">
      {/* Top Navigation */}
      <div className="absolute flex items-center top-4 left-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="#19183B" className="logo-icon" viewBox="0 0 16 16">
          <path d="M8.27 8.074c0.893 0 1.419 -0.545 1.419 -1.488s-0.526 -1.482 -1.42 -1.482H6.778v2.97z"></path>
          <path d="M2 0a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2V2a2 2 0 0 0 -2 -2zm3.5 4.002h2.962C10.045 4.002 11 5.104 11 6.586c0 1.494 -0.967 2.578 -2.55 2.578H6.784V12H5.5z"></path>
        </svg>
      </div>

      <div className="top-bar" data-aos="fade-down">
        <button className="signin-btn" onClick={handleGoogleSignIn}>
          Sign In
        </button>
      </div>

      {/* Logo / Branding */}
      <h1 className="mb-4 brand-title" data-aos="fade-up">
        Prompto
      </h1>

      {/* Subtitle */}
      <p className="mb-8 subtitle" data-aos="fade-up" data-aos-delay="200">
        Turn your input into well-crafted prompts.
      </p>

      {/* Input + Button */}
      <div className="w-full max-w-xl mt-6" data-aos="fade-up" data-aos-delay="400">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 input-box"
            placeholder={placeholder}
          />
          <button onClick={handleSubmit} className="enter-btn">
            Enter
          </button>
        </div>
      </div>

      {/* Response */}
      <div className="w-full max-w-xl mt-6 response-box" data-aos="fade-up" data-aos-delay="600">
        {loading ? (
          <div className="typing-dots">
            <span></span><span></span><span></span>
          </div>
        ) : (
          response && <p>{response}</p>
        )}
      </div>
    </div>
  );
}

export default App;
