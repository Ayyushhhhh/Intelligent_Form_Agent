import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Loader2, FileText, Brain, CheckCircle } from "lucide-react"

interface ProcessingStatusProps {
  fileName: string
  stage: 'uploading' | 'extracting' | 'analyzing' | 'completed'
  progress: number
}

export default function ProcessingStatus({ fileName, stage, progress }: ProcessingStatusProps) {
  const getStageInfo = () => {
    switch (stage) {
      case 'uploading':
        return {
          icon: <Loader2 className="w-5 h-5 animate-spin text-blue-500" />,
          title: 'Uploading Document',
          description: 'Processing your file...'
        }
      case 'extracting':
        return {
          icon: <FileText className="w-5 h-5 text-orange-500" />,
          title: 'Extracting Content',
          description: 'Reading text and form fields...'
        }
      case 'analyzing':
        return {
          icon: <Brain className="w-5 h-5 text-purple-500" />,
          title: 'AI Analysis',
          description: 'Understanding form structure and content...'
        }
      case 'completed':
        return {
          icon: <CheckCircle className="w-5 h-5 text-green-500" />,
          title: 'Analysis Complete',
          description: 'Your form is ready for interaction!'
        }
    }
  }

  const stageInfo = getStageInfo()

  return (
    <Card data-testid="status-processing">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            {stageInfo.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold" data-testid="text-processing-title">
              {stageInfo.title}
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              {stageInfo.description}
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="truncate">{fileName}</span>
                <span className="font-mono">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}