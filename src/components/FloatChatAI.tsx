import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface FloatChatAIProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
}

const quickPrompts = [
  'Arabian Sea overview',
  'ARGO float locations',
  'Temperature at 150m depth',
  'Salinity trends',
];

const demoResponses = [
  '247 active ARGO floats in the Arabian Sea. Average sea surface temperature is 28.7°C with high data quality. I can pull detailed temperature profiles if needed.',
  'The thermocline is pronounced at 150m depth in this region. Seasonal monsoon patterns are the primary driver of surface salinity variation.',
  'ARGO network uptime is 98.1%. Float ARGO_590234 shows slightly irregular dive intervals — likely drift, not equipment failure.',
];

export default function FloatChatAI({ isOpen, onOpenChange, className }: FloatChatAIProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Ask about ARGO floats, ocean regions, temperature profiles, or salinity trends.',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const simulateResponse = () => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: demoResponses[Math.floor(Math.random() * demoResponses.length)],
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleSendMessage = (text?: string) => {
    const value = (text ?? inputValue).trim();
    if (!value) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text: value, isUser: true, timestamp: new Date() },
    ]);
    simulateResponse();
    setInputValue('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={cn('fixed bottom-[4.5rem] right-6 z-30 w-[340px]', className)}
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="glass-panel flex h-[440px] flex-col overflow-hidden rounded-xl">
            <div className="panel-header shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-md border border-border/60 bg-muted/30">
                  <Sparkles className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="panel-title">Assistant</p>
                  <p className="panel-subtitle">Ocean data queries</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-refined px-4 py-3 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn('flex', message.isUser ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-xl px-3 py-2.5 text-sm leading-relaxed',
                      message.isUser
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/50 border border-border/40 text-foreground'
                    )}
                  >
                    <p>{message.text}</p>
                    <p className="mt-1.5 font-mono-data text-[10px] opacity-50">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-xl border border-border/40 bg-muted/50 px-3 py-2.5">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="h-1 w-1 rounded-full bg-muted-foreground/60 animate-pulse"
                          style={{ animationDelay: `${i * 150}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="shrink-0 border-t border-border/40 p-3 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSendMessage(prompt)}
                    className="rounded-md border border-border/50 bg-muted/20 px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-border hover:text-foreground"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question…"
                  className="h-9 flex-1 border-border/50 bg-muted/20 text-sm focus-visible:ring-1 focus-visible:ring-primary/40"
                />
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim()}
                  size="sm"
                  className="h-9 w-9 shrink-0 p-0"
                >
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
