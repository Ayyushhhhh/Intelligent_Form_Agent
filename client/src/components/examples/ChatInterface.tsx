import ChatInterface from '../ChatInterface'

export default function ChatInterfaceExample() {
  return (
    <div className="p-6 max-w-2xl">
      <ChatInterface
        formIds={['form-1', 'form-2']}
        onSendMessage={(message) => console.log('Message sent:', message)}
      />
    </div>
  )
}