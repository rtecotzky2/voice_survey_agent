import React, { useState, useEffect } from 'react';
import { Play, Mic, MicOff, SkipForward, RotateCcw, Volume2, CheckCircle } from 'lucide-react';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';

// Sample survey questions - you can modify these
const surveyQuestions = [
  "What is your name?",
  "How old are you?",
  "What is your favorite color?",
  "What do you like most about technology?",
  "What are your hobbies?",
  "Where do you see yourself in 5 years?",
  "What's your favorite food?",
  "What motivates you the most?"
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [surveyCompleted, setSurveyCompleted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [error, setError] = useState('');

  const { speak, cancel, speaking, supported: ttsSupported } = useSpeechSynthesis();
  const { 
    transcript, 
    isListening, 
    supported: sttSupported, 
    startListening, 
    stopListening, 
    resetTranscript 
  } = useSpeechRecognition();

  // Auto-read question when it changes
  useEffect(() => {
    if (hasStarted && !surveyCompleted && ttsSupported) {
      const timer = setTimeout(() => {
        readCurrentQuestion();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentQuestion, hasStarted, surveyCompleted]);

  // Update current answer when transcript changes
  useEffect(() => {
    setCurrentAnswer(transcript);
  }, [transcript]);

  const readCurrentQuestion = () => {
    if (currentQuestion < surveyQuestions.length) {
      const questionText = `Question ${currentQuestion + 1}. ${surveyQuestions[currentQuestion]}`;
      speak(questionText);
    }
  };

  const startSurvey = () => {
    setHasStarted(true);
    setError('');
  };

  const startRecording = () => {
    if (!sttSupported) {
      setError('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }
    
    setError('');
    resetTranscript();
    startListening();
  };

  const stopRecording = () => {
    stopListening();
  };

  const nextQuestion = () => {
    if (currentAnswer.trim()) {
      // Save the current answer
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = currentAnswer.trim();
      setAnswers(newAnswers);
      
      // Move to next question or complete survey
      if (currentQuestion < surveyQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setCurrentAnswer('');
        resetTranscript();
      } else {
        setSurveyCompleted(true);
        speak("Survey completed! Thank you for your responses.");
      }
    } else {
      setError('Please provide an answer before moving to the next question.');
    }
  };

  const skipQuestion = () => {
    // Save empty answer and move to next
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = 'No answer provided';
    setAnswers(newAnswers);
    
    if (currentQuestion < surveyQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentAnswer('');
      resetTranscript();
    } else {
      setSurveyCompleted(true);
      speak("Survey completed! Thank you for your responses.");
    }
  };

  const restartSurvey = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSurveyCompleted(false);
    setHasStarted(false);
    setCurrentAnswer('');
    setError('');
    resetTranscript();
    cancel();
  };

  const progress = ((currentQuestion + 1) / surveyQuestions.length) * 100;

  if (!hasStarted) {
    return (
      <div className="app">
        <div className="survey-header">
          <h1 className="survey-title">Voice Survey</h1>
          <p className="survey-subtitle">
            Complete our survey using voice commands. We'll read each question aloud and record your spoken answers.
          </p>
        </div>

        {!ttsSupported && (
          <div className="error-message">
            Text-to-speech is not supported in your browser. Questions won't be read aloud.
          </div>
        )}

        {!sttSupported && (
          <div className="error-message">
            Speech recognition is not supported in your browser. Please use Chrome or Edge for the best experience.
          </div>
        )}

        <div className="controls">
          <button onClick={startSurvey} className="btn btn-primary">
            <Play size={20} />
            Start Survey
          </button>
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'left' }}>
          <h3 style={{ marginBottom: '1rem', color: '#4a5568' }}>Survey Preview:</h3>
          <ul style={{ color: '#718096', lineHeight: '1.8' }}>
            {surveyQuestions.map((question, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>
                {index + 1}. {question}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (surveyCompleted) {
    return (
      <div className="app">
        <div className="survey-header">
          <CheckCircle size={48} style={{ color: '#48bb78', margin: '0 auto 1rem' }} />
          <h1 className="survey-title">Survey Complete!</h1>
          <p className="survey-subtitle">
            Thank you for completing our voice survey. Here are your responses:
          </p>
        </div>

        <div className="results-summary">
          {surveyQuestions.map((question, index) => (
            <div key={index} className="result-item">
              <div className="result-question">
                Q{index + 1}: {question}
              </div>
              <div className="result-answer">
                {answers[index] || 'No answer provided'}
              </div>
            </div>
          ))}
        </div>

        <div className="controls">
          <button onClick={restartSurvey} className="btn btn-primary">
            <RotateCcw size={20} />
            Start New Survey
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="survey-header">
        <h1 className="survey-title">Voice Survey</h1>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="progress-text">
          Question {currentQuestion + 1} of {surveyQuestions.length}
        </div>
      </div>

      <div className="question-card">
        <div className="question-number">
          Question {currentQuestion + 1}
        </div>
        <div className="question-text">
          {surveyQuestions[currentQuestion]}
        </div>

        {ttsSupported && (
          <button 
            onClick={readCurrentQuestion} 
            className="btn btn-secondary"
            disabled={speaking}
          >
            <Volume2 size={20} />
            {speaking ? 'Reading...' : 'Read Question'}
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {currentAnswer && (
        <div className="answer-preview">
          <strong>Your answer:</strong> {currentAnswer}
        </div>
      )}

      <div className="controls">
        <button
          onClick={isListening ? stopRecording : startRecording}
          className={`btn btn-record ${isListening ? 'recording' : ''}`}
          disabled={!sttSupported}
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          {isListening ? 'Stop Recording' : 'Start Recording'}
        </button>

        <button
          onClick={nextQuestion}
          className="btn btn-primary"
          disabled={!currentAnswer.trim()}
        >
          <CheckCircle size={20} />
          {currentQuestion === surveyQuestions.length - 1 ? 'Complete Survey' : 'Next Question'}
        </button>

        <button
          onClick={skipQuestion}
          className="btn btn-secondary"
        >
          <SkipForward size={20} />
          Skip
        </button>
      </div>

      {isListening && (
        <div className="recording-indicator">
          🎤 Recording... Speak your answer now
        </div>
      )}
    </div>
  );
}

export default App;