import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Bot, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { sendChatMessage, getChatHistory } from "@/lib/api"
import type { ChatMessage } from "@shared/schema"

interface ChatInterfaceProps {
  formIds: string[]
}

export default function ChatInterface({ formIds }: ChatInterfaceProps) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(true)

  useEffect(() => {
    loadChatHistory()
  }, [formIds])

  const loadChatHistory = async () => {
    try {
      const history = await getChatHistory(formIds)
      setMessages(history)
    } catch (error) {
      console.error('Error loading chat history:', error)
      // Set welcome message if history fails to load
      setMessages([{
        id: '1',
        role: 'assistant',
        content: 'Hello! I\'m FormMind AI. Ask me anything about your uploaded forms - I can extract data, answer questions, or provide insights across multiple documents.',
        timestamp: new Date().toISOString(),
      }])
    } finally {
      setLoadingHistory(false)
    }
  }

  const handleSend = async () => {
    if (!message.trim() || isLoading) return

    const userMessageContent = message
    setMessage('')
    setIsLoading(true)

    try {
      const assistantMessage = await sendChatMessage(userMessageContent, formIds)
      
      // Reload chat history to get both user and assistant messages
      await loadChatHistory()
    } catch (error) {
      console.error('Error sending message:', error)
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your message. Please try again.',
        timestamp: new Date().toISOString(),
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (timestamp: string) => {
    try {
      return new Date(timestamp).toLocaleTimeString()
    } catch {
      return timestamp
    }
  }

  if (loadingHistory) {
    return (
      <Card className="h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Loading chat...</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="h-96 flex flex-col" data-testid="interface-chat">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          FormMind Chat
          {formIds.length > 0 && (
            <Badge variant="secondary" className="ml-auto">
              {formIds.length} form{formIds.length !== 1 ? 's' : ''}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground py-8">
              <Bot className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No messages yet. Start a conversation!</p>
            </div>
          )}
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
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2 text-xs opacity-75">
                      Sources: {msg.citations.map(c => c.formId).join(', ')}
                    </div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground mt-1 text-center">
                  {formatTime(msg.timestamp)}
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
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={formIds.length === 0 ? "Upload forms first to chat about them..." : "Ask me anything about your forms..."}
            className="resize-none text-sm"
            rows={2}
            disabled={isLoading || formIds.length === 0}
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSend} 
            disabled={!message.trim() || isLoading || formIds.length === 0}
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
