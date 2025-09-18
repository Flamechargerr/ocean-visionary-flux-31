import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Mic, X, Sparkles, Brain, Zap, Globe, BarChart3, Thermometer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  suggestions?: string[];
}

interface FloatChatAIProps {
  className?: string;
}

export default function FloatChatAI({ className }: FloatChatAIProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Welcome to OceanScope AI! I'm your advanced ocean data assistant. Ask me about ARGO floats, temperature profiles, salinity trends, or explore any ocean region data.",
      isUser: false,
      timestamp: new Date(),
      suggestions: [
        "Show Arabian Sea data",
        "ARGO float locations", 
        "Temperature profiles",
        "Salinity trends",
        "Ocean current analysis",
        "Regional comparisons"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { icon: Globe, text: "Show Arabian Sea data", color: "text-blue-400" },
    { icon: BarChart3, text: "ARGO float locations", color: "text-green-400" },
    { icon: Thermometer, text: "Temperature profiles", color: "text-red-400" },
    { icon: Zap, text: "Salinity trends", color: "text-yellow-400" }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      const responses = [
        "I found 247 active ARGO floats in the Arabian Sea region. The average sea surface temperature is 28.7°C with excellent data quality. Would you like detailed temperature profiles?",
        "Current ocean data shows interesting temperature gradients. The thermocline is particularly pronounced at 150m depth. I can generate detailed visualization charts for you.",
        "Salinity levels in the selected region show seasonal variations. The monsoon period significantly affects surface salinity. Shall I show you the 30-day trend analysis?",
        "ARGO float network is operating at 96% efficiency. I've detected some interesting anomalies in float ARGO_234. Would you like me to investigate further?"
      ];

      const newMessage: Message = {
        id: Date.now().toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date(),
        suggestions: [
          "Show detailed charts",
          "Generate report",
          "Compare regions",
          "Export data"
        ]
      };

      setMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    simulateAIResponse(inputValue);
    setInputValue('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    setTimeout(() => setIsListening(false), 3000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className={`fixed bottom-8 left-8 z-50 ${className}`}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 2, duration: 0.8, type: "spring" }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-gradient-primary shadow-glow hover:shadow-aurora transition-all duration-300 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-aurora opacity-0 group-hover:opacity-20 transition-opacity" />
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageCircle className="w-6 h-6" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 left-8 w-96 h-[500px] z-50"
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Card className="glass-intense h-full flex flex-col overflow-hidden">
              <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-bold holo-text flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary animate-pulse" />
                    OceanScope AI
                  </CardTitle>
                  <Badge variant="outline" className="glass-panel">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                    Online
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Advanced ocean data analysis assistant
                </p>
              </CardHeader>

              <CardContent className="p-0 flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] ${
                          message.isUser 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-card/50 border border-border/50'
                        } rounded-xl p-3 glass-panel`}>
                          <p className="text-sm">{message.text}</p>
                          <p className="text-xs mt-1 opacity-60">
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                          
                          {/* Suggestions */}
                          {message.suggestions && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              transition={{ delay: 0.5, duration: 0.3 }}
                              className="mt-3 space-y-1"
                            >
                              {message.suggestions.map((suggestion, index) => (
                                <Button
                                  key={index}
                                  onClick={() => handleSuggestionClick(suggestion)}
                                  className="w-full text-xs h-8 bg-transparent border border-border/30 hover:bg-primary/20 transition-colors"
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {/* Typing Indicator */}
                  <AnimatePresence>
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex justify-start"
                      >
                        <div className="bg-card/50 border border-border/50 rounded-xl p-3 glass-panel">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              {[...Array(3)].map((_, i) => (
                                <motion.div
                                  key={i}
                                  className="w-2 h-2 bg-primary rounded-full"
                                  animate={{ scale: [1, 1.2, 1] }}
                                  transition={{ 
                                    duration: 0.6, 
                                    repeat: Infinity, 
                                    delay: i * 0.2 
                                  }}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground">AI is thinking...</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Prompts */}
                <div className="p-3 border-t border-border/50 bg-card/20">
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {quickPrompts.map((prompt, index) => {
                      const Icon = prompt.icon;
                      return (
                        <Button
                          key={index}
                          onClick={() => handleSuggestionClick(prompt.text)}
                          className="text-xs h-8 bg-transparent border border-border/30 hover:bg-primary/20 transition-colors flex items-center gap-2"
                        >
                          <Icon className={`w-3 h-3 ${prompt.color}`} />
                          <span>{prompt.text}</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Input */}
                <div className="p-3 border-t border-border/50">
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask about ocean data, ARGO floats..."
                        className="pr-10 bg-transparent border-border/50 focus:border-primary/50"
                      />
                      <Button
                        onClick={handleVoiceInput}
                        className={`absolute right-1 top-1/2 transform -translate-y-1/2 w-8 h-8 p-0 rounded-full ${
                          isListening 
                            ? 'bg-accent text-accent-foreground animate-pulse-glow' 
                            : 'bg-transparent hover:bg-primary/20'
                        }`}
                      >
                        <Mic className="w-4 h-4" />
                      </Button>
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim()}
                      className="w-10 h-10 p-0 rounded-full bg-primary hover:bg-primary/90 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}