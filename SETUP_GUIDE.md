# Medical AI Assistant - Setup Guide

This guide will walk you through setting up and running both the backend server and frontend client for the AI Medical Assistant application.

## Prerequisites

- Node.js (v16 or higher) and npm installed on your system
- A Google Gemini API key (get one from [Google AI Studio](https://makersuite.google.com/app/apikey))

---

## Part 1: Backend Server Setup

### Step 1: Navigate to the Server Directory

```bash
cd medical-ai-server
```

### Step 2: Install Dependencies

The dependencies should already be installed, but if needed, run:

```bash
npm install
```

### Step 3: Configure Your API Key

1. Open the `.env` file in the `medical-ai-server` directory
2. Replace `YOUR_KEY_WILL_GO_HERE` with your actual Gemini API key:

```env
GEMINI_API_KEY="your-actual-api-key-here"
```

**Important:** 
- Keep your API key secret and never commit it to version control
- The `.env` file is already in `.gitignore` to protect your key

### Step 4: Start the Backend Server

```bash
npm start
```

You should see:
```
🚀 Medical AI Server running on http://localhost:3000
📡 API endpoint: http://localhost:3000/api/chat
```

**Keep this terminal window open** - the server needs to be running for the frontend to work.

---

## Part 2: Frontend Client Setup

### Step 1: Open a New Terminal Window

Keep the backend server running in the first terminal, and open a **new terminal window**.

### Step 2: Navigate to the Client Directory

```bash
cd medical-ai-client
```

### Step 3: Install Dependencies

The dependencies should already be installed, but if needed, run:

```bash
npm install
```

### Step 4: Start the Frontend Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Open the Application

Open your browser and navigate to: **http://localhost:5173**

You should see the AI Medical Assistant interface with:
- A header with the app title and heartbeat icon
- A red disclaimer banner at the top
- A chat interface ready for your questions

---

## Part 3: Testing the Application

### Test Plan

Follow these steps to verify everything is working:

1. **Verify Backend is Running**
   - Check the terminal where you ran `npm start` in `medical-ai-server`
   - You should see the server running message

2. **Verify Frontend is Running**
   - Check the terminal where you ran `npm run dev` in `medical-ai-client`
   - You should see the Vite server running on port 5173

3. **Test the UI**
   - Open http://localhost:5173 in your browser
   - You should see a clean, professional interface with:
     - Header: "AI Medical Assistant" with a heartbeat icon
     - Red disclaimer banner at the top
     - Empty chat area with placeholder text
     - Input field at the bottom with a "Send" button

4. **Test a Simple Query**
   - Type a question in the input field, e.g., "What are the symptoms of a common cold?"
   - Click "Send" or press Enter
   - You should see:
     - Your message appear in a blue bubble (right-aligned)
     - A loading spinner while the AI processes
     - The AI's response appear in a gray bubble (left-aligned)
     - The response should start with the safety disclaimer

5. **Verify Safety Features**
   - Check that every AI response includes the disclaimer at the beginning
   - The disclaimer should be prominent and clear

6. **Test Error Handling**
   - Stop the backend server temporarily
   - Try sending a message
   - You should see an error message displayed in the chat

7. **Test Markdown Rendering**
   - Ask a question that might return formatted text
   - Verify that the AI's response properly renders markdown (headers, lists, bold text, etc.)

---

## Troubleshooting

### Backend Issues

**Problem: "GEMINI_API_KEY is not set"**
- **Solution:** Make sure you've created the `.env` file in `medical-ai-server` and added your API key

**Problem: "Invalid API key"**
- **Solution:** Verify your API key is correct and has the necessary permissions

**Problem: Port 3000 already in use**
- **Solution:** Either stop the process using port 3000, or change the PORT in `server.js` or set it in `.env`:
  ```env
  PORT=3001
  ```

### Frontend Issues

**Problem: "Cannot connect to server" or CORS errors**
- **Solution:** 
  - Make sure the backend server is running on port 3000
  - Check that `server.js` has CORS configured for `http://localhost:5173`
  - Verify the API endpoint in `ChatInterface.jsx` points to `http://localhost:3000/api/chat`

**Problem: Port 5173 already in use**
- **Solution:** Vite will automatically use the next available port, or you can specify one:
  ```bash
  npm run dev -- --port 5174
  ```

**Problem: Tailwind styles not applying**
- **Solution:** 
  - Verify `tailwind.config.js` has the correct content paths
  - Check that `src/index.css` includes the Tailwind directives
  - Restart the dev server

---

## Project Structure

```
Doctor_LLM_Gemini/
├── medical-ai-server/          # Backend (Express + Gemini API)
│   ├── server.js               # Main server file
│   ├── .env                    # API key (create this file)
│   ├── .gitignore
│   └── package.json
│
└── medical-ai-client/          # Frontend (React + Vite)
    ├── src/
    │   ├── App.jsx             # Main app component
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Disclaimer.jsx
    │   │   ├── ChatInterface.jsx
    │   │   ├── MessageDisplay.jsx
    │   │   ├── Message.jsx
    │   │   ├── MessageInput.jsx
    │   │   └── LoadingSpinner.jsx
    │   ├── index.css           # Tailwind CSS
    │   └── main.jsx
    ├── tailwind.config.js
    └── package.json
```

---

## Next Steps

- Customize the UI colors and styling in `tailwind.config.js`
- Adjust the system instruction in `server.js` to modify AI behavior
- Add more features like chat history persistence, user authentication, etc.

---

## Security Notes

⚠️ **Important Security Reminders:**

1. **Never commit your `.env` file** - It contains your API key
2. **Never share your API key** - Keep it private
3. **The backend should be the only place** that accesses the Gemini API
4. **In production**, use environment variables or a secure secret management service
5. **Consider rate limiting** for production use
6. **Add authentication** if deploying publicly

---

## Support

If you encounter any issues not covered in this guide:
1. Check the terminal output for error messages
2. Verify all dependencies are installed correctly
3. Ensure both servers are running on the correct ports
4. Check that your API key is valid and has the necessary permissions

Happy coding! 🚀

