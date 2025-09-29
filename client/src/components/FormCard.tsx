import { FileText, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface FormCardProps {
  id: string
  name: string
  type: string
  status: 'processing' | 'completed' | 'error'
  uploadedAt: string
  confidence?: number
  onView: (id: string) => void
  onAnalyze: (id: string) => void
}

export default function FormCard({ 
  id, 
  name, 
  type, 
  status, 
  uploadedAt, 
  confidence, 
  onView, 
  onAnalyze 
}: FormCardProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'processing':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    }
  }

  return (
    <Card className="hover-elevate" data-testid={`card-form-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate" data-testid={`text-form-name-${id}`}>
                {name}
              </h3>
              <p className="text-sm text-muted-foreground">{type}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {getStatusIcon()}
            <Badge className={getStatusColor()}>
              {status}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Uploaded</span>
            <span>{uploadedAt}</span>
          </div>
          
          {confidence !== undefined && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Confidence</span>
              <span className="font-mono text-primary">{Math.round(confidence * 100)}%</span>
            </div>
          )}
          
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              onClick={() => {
                console.log('Viewing form:', id)
                onView(id)
              }}
              data-testid={`button-view-${id}`}
            >
              View
            </Button>
            <Button 
              size="sm" 
              className="flex-1"
              onClick={() => {
                console.log('Analyzing form:', id)
                onAnalyze(id)
              }}
              disabled={status !== 'completed'}
              data-testid={`button-analyze-${id}`}
            >
              Analyze
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}