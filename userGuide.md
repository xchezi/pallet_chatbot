# Pallet Query Assistant - User Guide

## Website Overview

**Purpose:** The Pallet Query Assistant helps you ask questions about pallet specifications and receive instant answers powered by Google's Gemini AI. Whether you need to know measurement capabilities, camera specifications, or general pallet information, this assistant provides accurate, context-aware responses.

**Access:** Public - No login required

---

## Powered by Manus

This application is built with cutting-edge technology to deliver fast, intelligent responses:

- **Frontend:** React 19 + TypeScript + Tailwind CSS for a responsive, modern interface
- **Backend:** Node.js Express with tRPC for type-safe API communication
- **Database:** MySQL with Drizzle ORM for reliable data management
- **AI Integration:** Google Gemini API for advanced natural language understanding
- **Deployment:** Auto-scaling infrastructure with global CDN for lightning-fast performance worldwide

---

## Using Your Website

### Getting Started with FAQ

The left sidebar displays eight frequently asked questions about pallet specifications. Click on any question like "What's the max pallet height?" or "Can my box of 100x80x60 cm fit in the pallet?" to instantly send it to the AI assistant. The response appears in the chat window within seconds.

### Asking Custom Questions

Type your own question in the input box at the bottom of the chat window. You can ask about pallet measurement capabilities, camera specifications, firmware versions, or any general question. Press Enter or click the send button to submit your query. The assistant displays a "Thinking..." animation while processing your question.

### Reading Responses

The AI assistant's responses appear as gray message bubbles on the left side of the chat. Your questions appear as blue bubbles on the right. Each message includes a timestamp. Scroll up to review previous questions and answers in your conversation history.

---

## Managing Your Website

You can customize your website through the Management UI accessible from the dashboard:

- **Settings:** Update the website title and logo to match your branding
- **Dashboard:** Monitor analytics and view visitor statistics
- **Database:** Manage backend data directly if needed
- **Secrets:** Store and update your Gemini API key securely

---

## Next Steps

Talk to Manus AI anytime to request changes or add features. You can enhance the assistant by adding more FAQ categories, integrating additional data sources, or customizing the response style. Start asking questions about your pallet system now to experience the power of AI-assisted knowledge discovery.

### Production Readiness

Before going live, ensure your Gemini API key is set to a production key:

- **Gemini API:** Update `GEMINI_API_KEY` in Settings → Secrets with your production API key from Google AI Studio
- Get production keys from https://makersuite.google.com/app/apikey before deploying to production
