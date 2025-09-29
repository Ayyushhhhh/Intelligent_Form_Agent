import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, AlertTriangle, GitCompare, FileText, Download } from "lucide-react"
import ConfidenceIndicator from "./ConfidenceIndicator"
import { getAnalysis } from "@/lib/api"
import type { AnalysisInsight } from "@shared/schema"

interface AnalysisPanelProps {
  formIds: string[]
}

export default function AnalysisPanel({ formIds }: AnalysisPanelProps) {
  const [insights, setInsights] = useState<AnalysisInsight[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGenerated, setHasGenerated] = useState(false)

  const handleGenerateReport = async () => {
    if (formIds.length === 0) return

    setIsGenerating(true)
    try {
      const analysisInsights = await getAnalysis(formIds)
      setInsights(analysisInsights)
      setHasGenerated(true)
    } catch (error) {
      console.error('Error generating analysis:', error)
      setInsights([])
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    // Auto-generate when formIds change and we have forms
    if (formIds.length > 0 && !hasGenerated) {
      handleGenerateReport()
    }
  }, [formIds])

  const getIcon = (type: string) => {
    switch (type) {
      case 'trend': return <TrendingUp className="w-5 h-5" />
      case 'anomaly': return <AlertTriangle className="w-5 h-5" />
      case 'comparison': return <GitCompare className="w-5 h-5" />
      default: return <FileText className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trend': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
      case 'anomaly': return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400'
      case 'comparison': return 'bg-green-500/10 text-green-600 dark:text-green-400'
      default: return 'bg-muted'
    }
  }

  if (formIds.length === 0) {
    return (
      <Card data-testid="panel-analysis">
        <CardHeader>
          <CardTitle>Cross-Document Analysis</CardTitle>
          <CardDescription>Upload multiple forms to unlock AI-powered insights</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <GitCompare className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No forms available for analysis</p>
            <p className="text-sm mt-2">Upload at least one form to get started</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card data-testid="panel-analysis">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Cross-Document Analysis</CardTitle>
            <CardDescription>
              AI-powered insights across {formIds.length} form{formIds.length !== 1 ? 's' : ''}
            </CardDescription>
          </div>
          <Button 
            onClick={handleGenerateReport}
            disabled={isGenerating}
            size="sm"
            data-testid="button-generate-report"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                {hasGenerated ? 'Regenerate' : 'Generate Report'}
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {isGenerating && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Analyzing your forms...</p>
            <p className="text-sm text-muted-foreground mt-2">This may take a moment</p>
          </div>
        )}

        {!isGenerating && insights.length === 0 && hasGenerated && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No insights generated</p>
            <p className="text-sm mt-2">Try uploading more forms or regenerate the analysis</p>
          </div>
        )}

        {!isGenerating && insights.length === 0 && !hasGenerated && (
          <div className="text-center py-12 text-muted-foreground">
            <GitCompare className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Click "Generate Report" to analyze your forms</p>
          </div>
        )}

        {!isGenerating && insights.length > 0 && (
          <>
            <div className="grid gap-4">
              {insights.map((insight, idx) => (
                <Card key={idx} className="hover-elevate" data-testid={`insight-${idx}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-md ${getTypeColor(insight.type)}`}>
                        {getIcon(insight.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-base">{insight.title}</CardTitle>
                          <Badge 
                            variant="secondary" 
                            className="capitalize"
                          >
                            {insight.type}
                          </Badge>
                        </div>
                        <CardDescription className="mt-1">{insight.description}</CardDescription>
                      </div>
                      <ConfidenceIndicator confidence={insight.confidence} size="sm" />
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <p>Analysis generated from {formIds.length} documents</p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    const report = JSON.stringify({ insights, formIds, timestamp: new Date().toISOString() }, null, 2)
                    const blob = new Blob([report], { type: 'application/json' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = 'analysis-report.json'
                    a.click()
                  }}
                  data-testid="button-export-analysis"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
