import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Bot, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  confidence?: number
  citations?: string[]
}

interface ChatInterfaceProps {
  formIds: string[]
  onSendMessage: (message: string) => void
}

export default function ChatInterface({ formIds, onSendMessage }: ChatInterfaceProps) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m FormMind AI. Ask me anything about your uploaded forms - I can extract data, answer questions, or provide insights across multiple documents.',
      timestamp: new Date().toLocaleTimeString(),
    }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!message.trim() || isLoading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString()
    }

    setMessages(prev => [...prev, userMessage])
    setMessage('')
    setIsLoading(true)
    
    console.log('Sending message:', message)
    onSendMessage(message)

    // //todo: remove mock functionality - simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant', 
        content: `Based on your uploaded forms, here's what I found: The documents contain information about ${formIds.length > 0 ? 'tax filing requirements' : 'various form fields'}. I can help extract specific data points or compare information across documents.`,
        timestamp: new Date().toLocaleTimeString(),
        confidence: 0.87,
        citations: formIds.slice(0, 2)
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <Card className="h-96 flex flex-col" data-testid="interface-chat">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          FormMind Chat
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              data-testid={`message-${msg.id}`}
            >
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`p-3 rounded-lg ${msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground ml-auto' 
                  : 'bg-muted'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                  {msg.confidence && (
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        Confidence: {Math.round(msg.confidence * 100)}%
                      </Badge>
                    </div>
                  )}
                  {msg.citations && (
                    <div className="mt-1 text-xs text-muted-foreground">
                      Sources: {msg.citations.join(', ')}
                    </div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground mt-1 text-center">
                  {msg.timestamp}
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'order-1 bg-primary' : 'order-2 bg-muted'}`}>
                {msg.role === 'user' ? 
                  <User className="w-3 h-3 text-primary-foreground" /> : 
                  <Bot className="w-3 h-3" />
                }
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                <Bot className="w-3 h-3" />
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex gap-2">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your forms..."
            className="flex-1 min-h-0 resize-none"
            rows={2}
            disabled={isLoading}
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSend}
            disabled={!message.trim() || isLoading}
            size="icon"
            data-testid="button-send-message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}