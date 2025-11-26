import { useState, useEffect, useRef } from 'react';
import { Send, Camera, Loader2, User, Bot } from 'lucide-react';
import '../styles/App.css'; // Ensure we have access to styles

export default function ChatInterface({ onComplete }) {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'agent', text: "Hi there. I'm ClaimBot. I'm here to help you report your incident quickly. Are you safe right now?" }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Simulate upload
            const userMsg = { id: Date.now(), sender: 'user', text: `[Uploaded Image: ${file.name}]` };
            setMessages(prev => [...prev, userMsg]);
            setIsTyping(true);
            processAIResponse(userMsg.text);
        }
    };
    const processAIResponse = (lastUserText) => {
        setTimeout(() => {
            let responseText = "";

            // Simple keyword matching for the "vibe"
            if (lastUserText.includes("Uploaded Image")) {
                responseText = "Thanks. I'm analyzing the details now...";
                // Trigger completion after a delay
                setTimeout(() => {
                    onComplete({
                        description: messages[3]?.text || "Collision",
                        damageType: "Collision",
                        estimatedCost: 850
                    });
                }, 2000);
            } else if (messages.length === 1) { // After "Are you safe?"
                responseText = "Glad to hear that. Can you briefly describe what happened? (e.g., 'I was rear-ended at a light')";
            } else if (messages.length === 3) { // After description
                responseText = "I understand. I've pulled up your policy (Gold Plan). It looks like you have full collision coverage. Was anyone else involved or injured?";
            } else if (messages.length === 5) { // After injury check
                responseText = "Okay. To process this instantly, I need a photo of the damage. You can upload it here.";
            } else {
                responseText = "I'm analyzing that...";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'agent', text: responseText }]);
            setIsTyping(false);
        }, 1500);
    };

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: inputText };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');
        setIsTyping(true);

        processAIResponse(userMsg.text);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div className="chat-container card" style={{ height: '600px', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            <div className="chat-header" style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ background: 'var(--accent)', padding: '0.5rem', borderRadius: '50%', color: 'white' }}>
                    <Bot size={20} />
                </div>
                <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>ClaimBot</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <span style={{ width: 6, height: 6, background: 'currentColor', borderRadius: '50%' }}></span>
                        Online
                    </span>
                </div>
            </div>

            <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {messages.map((msg) => (
                    <div key={msg.id} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                        <div style={{
                            background: msg.sender === 'user' ? 'var(--accent)' : '#f1f5f9',
                            color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                            padding: '0.75rem 1rem',
                            borderRadius: '1rem',
                            borderBottomRightRadius: msg.sender === 'user' ? '0.25rem' : '1rem',
                            borderTopLeftRadius: msg.sender === 'agent' ? '0.25rem' : '1rem'
                        }}>
                            {msg.text}
                        </div>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.25rem', display: 'block', textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
                            {msg.sender === 'user' ? 'You' : 'Agent'}
                        </span>
                    </div>
                ))}
                {isTyping && (
                    <div style={{ alignSelf: 'flex-start', background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '1rem', borderTopLeftRadius: '0.25rem' }}>
                        <Loader2 className="spin" size={16} style={{ animation: 'spin 1s linear infinite' }} />
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input" style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept="image/*"
                    onChange={handleFileUpload}
                />
                <button className="btn btn-ghost" style={{ padding: '0.5rem' }} onClick={() => fileInputRef.current?.click()}>
                    <Camera size={20} />
                </button>
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    style={{ flex: 1, padding: '0.5rem 1rem', borderRadius: '999px', border: '1px solid #e2e8f0', outline: 'none' }}
                />
                <button className="btn btn-primary" onClick={handleSend} disabled={!inputText.trim() || isTyping} style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0 }}>
                    <Send size={18} />
                </button>
            </div>
            <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
}
