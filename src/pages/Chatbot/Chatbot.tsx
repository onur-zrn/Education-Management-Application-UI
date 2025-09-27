import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, X, Bot, User } from 'lucide-react';
import axios from 'axios';
import './Chatbot.css'

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'normal' | 'error' | 'success';
}

interface ChatbotProps {
  darkTheme?: boolean;
  onSendMessage?: (message: string) => Promise<string>;
  botName?: string;
  placeholder?: string;
}

const Chatbot: React.FC<ChatbotProps> = ({
  darkTheme = false,
  botName = "Chatbot",
  placeholder = "Mesajınızı yazın..."
})=> {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Merhaba! Size nasıl yardımcı olabilirim?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const addMessage = (text: string, sender: 'user' | 'bot', type: 'normal' | 'error' | 'success' = 'normal') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      type
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    addMessage(userMessage, 'user');

    setIsLoading(true);
    setIsTyping(true);
    
    try {
      const response = await axios.post('https://localhost:8443/dev/v1/chat', {
        message: userMessage
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      setIsTyping(false);
      // API'den gelen cevabı göster
      addMessage(response.data, 'bot');
    } catch (error) {
      setIsTyping(false);
      addMessage('Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.', 'bot', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px';
  };

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const TypingIndicator = () => (
    <div className="chatbot-message bot">
      <div className="chatbot-avatar bot">
        <Bot size={16} />
      </div>
      <div className="chatbot-typing">
        <div className="chatbot-typing-dot"></div>
        <div className="chatbot-typing-dot"></div>
        <div className="chatbot-typing-dot"></div>
        <span className="chatbot-typing-text">yazıyor...</span>
      </div>
    </div>
  );

  const LoadingSpinner = () => (
    <div className="chatbot-loading">
      Yükleniyor...
    </div>
  );

  return (
    <>
      
      
      
      <div className="chatbot-wrapper">
        {isOpen ? (
          <div className={`chatbot-container ${darkTheme ? 'dark-theme' : ''}`}>
            {/* Header */}
            <div className="chatbot-header">
              <MessageCircle className="chatbot-header-icon" size={20} />
              {botName}
              <button 
                className="chatbot-close-btn"
                onClick={toggleChatbot}
                aria-label="Chatbot'u kapat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {isLoading && <LoadingSpinner />}
              
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`chatbot-message ${message.sender} ${message.type || ''}`}
                >
                  <div className={`chatbot-avatar ${message.sender}`}>
                    {message.sender === 'bot' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  
                  <div>
                    <div className="chatbot-message-bubble">
                      {message.text}
                    </div>
                    <div className="chatbot-message-time">
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chatbot-input-container">
              <textarea
                ref={inputRef}
                className="chatbot-input"
                value={inputValue}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder={placeholder}
                rows={1}
                disabled={isLoading}
              />
              <button
                className="chatbot-send-btn"
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                aria-label="Mesaj gönder"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        ) : (
          <button
            className="chatbot-toggle-btn"
            onClick={toggleChatbot}
            aria-label="Chatbot'u aç"
          >
            <MessageCircle size={28} />
          </button>
        )}
      </div>
    </>
  );
};

export default Chatbot;