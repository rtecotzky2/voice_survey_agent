# Voice Survey App

A modern React application for conducting voice surveys with automatic text-to-speech and speech-to-text functionality.

## Features

🎤 **Voice Recording**: Record answers using speech-to-text technology
🔊 **Text-to-Speech**: Questions are automatically read aloud
📊 **Progress Tracking**: Visual progress bar and question counter
💾 **Answer Storage**: All responses are saved and displayed at the end
🎨 **Modern UI**: Beautiful, responsive design with smooth animations
🔄 **Survey Management**: Navigate, skip questions, and restart surveys

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Modern browser with Web Speech API support (Chrome, Edge recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd voice-survey-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Browser Compatibility

### Text-to-Speech (Web Speech API)
- ✅ Chrome/Chromium
- ✅ Safari
- ✅ Edge
- ✅ Firefox
- ✅ Most mobile browsers

### Speech-to-Text (Web Speech API)
- ✅ Chrome/Chromium (recommended)
- ✅ Edge
- ❌ Firefox (not supported)
- ❌ Safari (not supported)
- ⚠️ Mobile browsers (limited support)

**For the best experience, use Google Chrome or Microsoft Edge.**

## How to Use

1. **Start Survey**: Click "Start Survey" to begin
2. **Listen**: Each question will be automatically read aloud
3. **Record**: Click the microphone button to start recording your answer
4. **Review**: Your transcribed answer will appear in real-time
5. **Continue**: Click "Next Question" to proceed or "Skip" to skip a question
6. **Complete**: View all your responses at the end

## Customizing Questions

To modify the survey questions, edit the `surveyQuestions` array in `src/App.jsx`:

```javascript
const surveyQuestions = [
  "What is your name?",
  "How old are you?",
  "What is your favorite color?",
  // Add your custom questions here
];
```

## Technical Implementation

### Components
- **App.jsx**: Main application component with survey logic
- **useSpeechSynthesis.js**: Custom hook for text-to-speech functionality
- **useSpeechRecognition.js**: Custom hook for speech-to-text functionality

### Key Features
- Real-time speech transcription
- Automatic question reading
- Progress tracking
- Responsive design
- Error handling for unsupported browsers

## Troubleshooting

### Speech Recognition Not Working
- Ensure you're using Chrome or Edge
- Check microphone permissions
- Verify HTTPS connection (required for speech recognition)

### No Audio Output
- Check browser audio settings
- Ensure text-to-speech is enabled in browser settings
- Try clicking the "Read Question" button manually

### Microphone Permission Denied
- Reload the page and allow microphone access
- Check browser settings for microphone permissions
- Ensure no other applications are using the microphone

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── hooks/
│   ├── useSpeechSynthesis.js    # Text-to-speech functionality
│   └── useSpeechRecognition.js  # Speech-to-text functionality
├── App.jsx                      # Main application component
├── main.jsx                     # React entry point
└── index.css                    # Global styles
```

## License

MIT License - feel free to use this project for your own surveys!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues or questions, please open an issue on the GitHub repository.