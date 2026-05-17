# Chat-Based Layout Agent

Welcome to the **Chat-Based Layout Agent**! This application is designed to demonstrate an intelligent, LLM-powered workflow for manipulating and previewing design layouts dynamically through natural language instructions. 

## 🎯 Project Objective
The primary objective of this project is to evaluate the integration of a **Chat Interface** with an **LLM (Large Language Model)** to perform complex **Layout Reasoning** and **JSON Transformation**. 

Instead of manually editing properties in an editor, users can simply type instructions such as:
- *"Convert this design to 9:16"*
- *"Move the headline to the top"*
- *"Keep the product large"*
- *"Make the headline smaller"*

The intelligent agent processes these intent-driven commands, understands the underlying spatial requirements, and outputs a fully updated JSON state—dynamically scaling bounding boxes, adjusting absolute coordinates (`x`, `y`), maintaining proportional geometries (`nw`, `nh`), and recalculating typography. 

## ✨ Key Features
- **Conversational Interface:** A sleek, modern sidebar chat built with React to interact continuously with the Layout Agent.
- **Real-Time Wireframe Preview:** Instantly visualizes the design modifications directly from the JSON model using scaled and proportionally bounded geometries.
- **Live JSON State Viewer:** Inspect the precise parameter modifications occurring under the hood as the agent reasons through instructions.
- **Follow-up Context:** Maintains chat history and layout state, allowing for complex, multi-step iterations without losing previous context.
- **Client-Side LLM Integration:** Communicates directly with the Google Gemini API to parse intents and generate structurally valid JSON updates.

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- A [Google Gemini API Key](https://aistudio.google.com/) for LLM reasoning capabilities.

### Installation & Execution
1. **Clone or download** the project folder.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Launch the app**: Open `http://localhost:5173` in your web browser.
5. **Configure API Key**: Click the Settings (gear) icon in the chat sidebar to input your Gemini API Key. Your key is stored locally in your browser and is never transmitted to any server other than the official Google Gemini API.

## 🛠️ Technology Stack
- **Framework:** React 18, Vite, TypeScript
- **Styling:** Premium Vanilla CSS Custom Properties (CSS Variables) with dynamic styling.
- **Icons:** `lucide-react`
- **AI Integration:** Google Generative AI (Gemini Flash 2.5) JSON Mode API.

---
*Developed as an interactive demonstration for intelligent, agentic layout processing.*
