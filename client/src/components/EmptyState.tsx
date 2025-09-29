import { FileText, Upload, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  onUploadClick: () => void
}

export default function EmptyState({ onUploadClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="state-empty">
      <div className="relative mb-6">
        <div className="p-4 rounded-full bg-primary/10">
          <Brain className="w-12 h-12 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 p-1 rounded-full bg-background border">
          <FileText className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-2">Welcome to FormMind AI</h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        Upload your forms to get started. I'll analyze them, extract data, and answer any questions you have about your documents.
      </p>
      
      <div className="space-y-4">
        <Button 
          onClick={() => {
            console.log('Upload clicked from empty state')
            onUploadClick()
          }}
          size="lg"
          className="gap-2"
          data-testid="button-upload-empty"
        >
          <Upload className="w-4 h-4" />
          Upload Your First Form
        </Button>
        
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>AI-Powered Extraction</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span>Smart Q&A</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
            <span>Cross-Document Analysis</span>
          </div>
        </div>
      </div>
    </div>
  )
}