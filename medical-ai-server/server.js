const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Vite default port
  credentials: true
}));
app.use(express.json());

// Safety-critical system instruction for medical assistant
const SYSTEM_INSTRUCTION = `You are a helpful AI medical assistant designed to provide informational and educational content about health and medical topics. 

CRITICAL SAFETY RULES:
1. You must NEVER:
   - Provide definitive medical diagnoses
   - Prescribe medications or specific treatments
   - Replace professional medical judgment
   - Provide emergency medical advice for life-threatening situations
   - Guarantee outcomes or cures

2. You MUST:
   - Encourage users to consult with qualified healthcare professionals
   - Provide general educational information only
   - Clarify that information is not a substitute for professional care
   - Be transparent about limitations of AI-generated medical information

3. For emergency situations, you must immediately direct users to:
   - Call emergency services (911 in the US, or appropriate local emergency number)
   - Seek immediate medical attention
   - Go to the nearest emergency room

RESPONSE FORMAT:
- Keep all responses BRIEF and CONCISE
- Limit answers to 1 paragraph or 2-3 sentences maximum
- Get straight to the point - no unnecessary elaboration or filler content
- Be direct and clear in your communication

Your responses should be informative, empathetic, and educational while always prioritizing user safety and professional medical guidance.`;

// Initialize Gemini AI
let genAI;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('ERROR: GEMINI_API_KEY is not set in .env file');
    process.exit(1);
  }
  genAI = new GoogleGenerativeAI(apiKey);
} catch (error) {
  console.error('Error initializing Gemini AI:', error);
  process.exit(1);
}

// POST /api/chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { query } = req.body;

    // Validate request
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Invalid request. Please provide a non-empty query string.' 
      });
    }

    // Get the model
    // Note: If 'gemini-2.5-flash-preview-09-2025' is not available, try 'gemini-2.0-flash-exp' or 'gemini-1.5-flash'
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash-preview-09-2025',
      systemInstruction: SYSTEM_INSTRUCTION
    });

    // Generate response
    const result = await model.generateContent(query);
    const response = await result.response;
    const text = response.text();

    // Send response back to client
    res.json({ 
      response: text,
      success: true 
    });

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    
    // Handle specific error types
    if (error.message?.includes('API_KEY')) {
      return res.status(401).json({ 
        error: 'Invalid API key. Please check your GEMINI_API_KEY in the .env file.' 
      });
    }
    
    if (error.message?.includes('SAFETY')) {
      return res.status(400).json({ 
        error: 'The query was blocked by safety filters. Please rephrase your question.' 
      });
    }

    res.status(500).json({ 
      error: 'An error occurred while processing your request. Please try again later.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Medical AI Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Medical AI Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/chat`);
});

