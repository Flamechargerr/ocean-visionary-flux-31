import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X, Brain, Globe, BarChart3, Thermometer, Zap } from 'lucide-react';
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

const quickPrompts = [
  { icon: Globe, text: 'Show Arabian Sea data', color: 'text-blue-400' },
  { icon: BarChart3, text: 'ARGO float locations', color: 'text-green-400' },
  { icon: Thermometer, text: 'Temperature profiles', color: 'text-red-400' },
  { icon: Zap, text: 'Salinity trends', color: 'text-yellow-400' },
];

const demoResponses = [
  'I found 247 active ARGO floats in the Arabian Sea region. The average sea surface temperature is 28.7C with good data quality. Would you like detailed temperature profiles?',
  'Current ocean data shows temperature gradients. The thermocline is pronounced at 150m depth. I can generate detailed visualization charts for you.',
  'Salinity levels in the selected region show seasonal variations. The monsoon period affects surface salinity. Shall I show you the 30-day trend analysis?',
  'ARGO float network is operating efficiently. I have detected some anomalies in float ARGO_234. Would you like me to investigate further?',
];

export default function FloatChatAI({ className }: FloatChatAIProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to OceanScope. I am your ocean data assistant. Ask me about ARGO floats, temperature profiles, salinity trends, or explore any ocean region data.',
      isUser: false,
      timestamp: new Date(),
      suggestions: [
        'Show Arabian Sea data',
        'ARGO float locations',
        'Temperature profiles',
        'Salinity trends',
        'Ocean current analysis',
        'Regional comparisons',
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const simulateResponse = (userMessage: string) => {
    setIsTyping(true);
    setTimeout(() => {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: demoResponses[Math.floor(Math.random() * demoResponses.length)],
        isUser: false,
        timestamp: new Date(),
        suggestions: ['Show detailed charts', 'Generate report', 'Compare regions', 'Export data'],
      };
      setMessages((prev) => [...prev, newMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
    simulateResponse(inputValue);
    setInputValue('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      <motion.div
        className={`fixed bottom-6 left-4 z-30 ${className}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring' }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90 p-0 relative"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-5 h-5" />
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
                <MessageCircle className="w-5 h-5" />
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-primary" />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-20 left-4 w-80 h-[480px] z-30"
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <Card className="border border-border/50 bg-card/95 backdrop-blur-md h-full flex flex-col overflow-hidden">
              <CardHeader className="pb-3 border-b border-border/30">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Brain className="w-4 h-4 text-primary" />
                    OceanScope AI
                  </CardTitle>
                  <Badge variant="outline" className="text-xs">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5" />
                    Online
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">Ocean data analysis assistant</p>
              </CardHeader>

              <CardContent className="p-0 flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-hide">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-lg p-3 text-sm ${
                            message.isUser
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted border border-border/30'
                          }`}
                        >
                          <p>{message.text}</p>
                          <p className="text-xs mt-1 opacity-60">
                            {message.timestamp.toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>

                          {message.suggestions && (
                            <div className="mt-2 space-y-1">
                              {message.suggestions.map((suggestion, index) => (
                                <Button
                                  key={index}
                                  onClick={() => handleSuggestionClick(suggestion)}
                                  variant="outline"
                                  size="sm"
                                  className="w-full text-xs h-7 justify-start"
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex justify-start"
                    >
                      <div className="bg-muted border border-border/30 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            {[0, 1, 2].map((i) => (
                              <div
                                key={i}
                                className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"
                                style={{ animationDelay: `${i * 150}ms` }}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">AI is thinking...</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t border-border/30 bg-muted/20">
                  <div className="grid grid-cols-2 gap-1.5 mb-2">
                    {quickPrompts.map((prompt, index) => {
                      const Icon = prompt.icon;
                      return (
                        <Button
                          key={index}
                          onClick={() => handleSuggestionClick(prompt.text)}
                          variant="outline"
                          size="sm"
                          className="text-xs h-7 justify-start px-2"
                        >
                          <Icon className={`w-3 h-3 mr-1.5 ${prompt.color}`} />
                          <span className="truncate">{prompt.text}</span>
                        </Button>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about ocean data..."
                      className="flex-1 h-9 bg-transparent border-border/50 focus-visible:ring-1 focus-visible:ring-primary/50 text-sm"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim()}
                      size="sm"
                      className="h-9 w-9 p-0 rounded-md"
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
