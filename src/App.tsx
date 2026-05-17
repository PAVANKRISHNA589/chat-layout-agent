import { useState, useRef, useEffect } from 'react';
import './App.css';
import { initialLayout } from './initialLayout';
import type { LayoutJSON } from './types';
import { processLayoutInstruction } from './utils/gemini';
import WireframePreview from './components/WireframePreview.tsx';
import JsonViewer from './components/JsonViewer.tsx';
import { Send, Settings, Sparkles, Loader2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
}

function App() {
  const [layout, setLayout] = useState<LayoutJSON>(initialLayout as unknown as LayoutJSON);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'agent', content: 'Hello! I am your Layout Agent. How can I modify the design for you today?' }
  ]);
  const [input, setInput] = useState('');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [showJson, setShowJson] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
    setShowSettings(false);
  };

  const handleSend = async () => {
    if (!input.trim() || !apiKey) return;
    if (!apiKey) {
      alert("Please set your Gemini API key in settings.");
      setShowSettings(true);
      return;
    }

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsProcessing(true);

    try {
      const updatedLayout = await processLayoutInstruction(currentInput, layout, apiKey);
      setLayout(updatedLayout);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'agent', content: "I've updated the layout based on your instruction." }]);
    } catch (error: unknown) {
      const errMessage = error instanceof Error ? error.message : String(error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'agent', content: `Error updating layout: ${errMessage}` }]);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="preloader-container">
        <div className="preloader-content">
          <Sparkles className="icon-sparkle preloader-icon" size={48} />
          <h2 className="preloader-title">Layout Agent</h2>
          <p className="preloader-subtitle">Loading environment...</p>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container fade-in">
      {/* Sidebar: Chat */}
      <aside className="sidebar">
        <header className="sidebar-header">
          <div className="title-area">
            <Sparkles className="icon-sparkle" size={20} />
            <h1>Layout Agent</h1>
          </div>
          <button className="icon-btn" onClick={() => setShowSettings(!showSettings)} title="Settings">
            <Settings size={20} />
          </button>
        </header>

        {showSettings && (
          <div className="settings-panel">
            <label>Gemini API Key</label>
            <input 
              type="password" 
              placeholder="AIzaSy..." 
              value={apiKey} 
              onChange={e => handleSaveApiKey(e.target.value)} 
            />
            <small>Stored locally in your browser.</small>
          </div>
        )}

        <div className="chat-area">
          <div className="messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isProcessing && (
              <div className="message agent processing">
                <Loader2 className="spinner" size={16} /> Thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="input-area">
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Convert this design to 9:16..."
              disabled={isProcessing}
            />
            <button className="send-btn" onClick={handleSend} disabled={isProcessing || !input.trim()}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content: Preview & JSON */}
      <main className="main-content">
        <div className="preview-section">
          <div className="section-header">
            <h2>Wireframe Preview</h2>
            <button className="toggle-json-btn" onClick={() => setShowJson(!showJson)}>
              {showJson ? 'Hide JSON' : 'Show JSON'}
            </button>
          </div>
          <div className="preview-container">
            <WireframePreview layout={layout} />
          </div>
        </div>
        {showJson && (
          <div className="json-section">
            <div className="section-header">
              <h2>Layout State (JSON)</h2>
            </div>
            <div className="json-container">
              <JsonViewer data={layout} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
