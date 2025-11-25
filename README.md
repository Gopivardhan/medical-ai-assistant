# 🏥 Medical AI Assistant

A modern, AI-powered medical information assistant built with React and Google's Gemini AI. This application provides educational medical information while maintaining strict safety protocols and encouraging professional medical consultation.

![Medical AI Assistant](https://img.shields.io/badge/React-19.1.1-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![Gemini AI](https://img.shields.io/badge/Google-Gemini%20AI-orange)

## ⚠️ Important Disclaimer

**This application is for informational and educational purposes only.** It does not provide medical diagnoses, prescribe treatments, or replace professional medical advice. Always consult with qualified healthcare professionals for medical concerns.

## ✨ Features

- 🤖 **AI-Powered Conversations**: Leverages Google's Gemini 2.5 Flash model for intelligent responses
- 🎨 **Modern UI**: Beautiful, responsive interface with terminal-style design
- ⚡ **Real-time Chat**: Instant responses with smooth animations
- 🔒 **Safety First**: Built-in safety protocols and medical disclaimers
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🌙 **Dark Mode**: Easy on the eyes with a sleek dark theme

## 🏗️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Markdown** - Message formatting
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Google Generative AI** - Gemini API integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Google Gemini API Key** ([Get one here](https://makersuite.google.com/app/apikey))

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/medical-ai-assistant.git
cd medical-ai-assistant
```

### 2. Server Setup

```bash
cd medical-ai-server
npm install
```

Create a `.env` file in the `medical-ai-server` directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
NODE_ENV=development
```

Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:3000`

### 3. Client Setup

Open a new terminal and navigate to the client directory:

```bash
cd medical-ai-client
npm install
```

Create a `.env` file in the `medical-ai-client` directory (optional):

```env
VITE_API_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

The client will run on `http://localhost:5173`

## 📁 Project Structure

```
Doctor_LLM_Gemini/
├── medical-ai-client/          # Frontend React application
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── Disclaimer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── LoadingPage.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Message.jsx
│   │   │   ├── MessageDisplay.jsx
│   │   │   └── MessageInput.jsx
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   ├── public/                 # Static assets
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── medical-ai-server/          # Backend Express server
│   ├── server.js               # Main server file
│   ├── package.json
│   └── .env                    # Environment variables (create this)
│
├── .gitignore
├── LICENSE
└── README.md
```

## 🔑 Environment Variables

### Server (.env)
| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |
| `PORT` | Server port (default: 3000) | ❌ No |
| `NODE_ENV` | Environment mode | ❌ No |

### Client (.env - optional)
| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | ❌ No (defaults to localhost:3000) |

## 🛠️ Available Scripts

### Client Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Server Scripts
```bash
npm run dev      # Start development server
npm start        # Start production server
```

## 🌐 API Endpoints

### POST `/api/chat`
Send a medical query and receive an AI-generated response.

**Request Body:**
```json
{
  "query": "What are the symptoms of flu?"
}
```

**Response:**
```json
{
  "response": "AI-generated medical information...",
  "success": true
}
```

### GET `/health`
Check server health status.

**Response:**
```json
{
  "status": "ok",
  "message": "Medical AI Server is running"
}
```

## 🎨 Features in Detail

### Safety Protocols
- No definitive diagnoses provided
- No medication prescriptions
- Emergency situations immediately directed to professional help
- Clear disclaimers throughout the application

### Response Format
- Brief and concise answers (1 paragraph maximum)
- Direct communication
- Educational focus
- Empathetic tone

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Legal Disclaimer

This software is provided "as is" without warranty of any kind. The creators and contributors are not liable for any damages or medical consequences resulting from the use of this application. Always seek professional medical advice for health concerns.

## 🙏 Acknowledgments

- Google Gemini AI for providing the language model
- React and Vite communities for excellent tooling
- Tailwind CSS for the styling framework
- Framer Motion for smooth animations

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Remember**: This is an educational tool. Always consult healthcare professionals for medical advice. 🏥
