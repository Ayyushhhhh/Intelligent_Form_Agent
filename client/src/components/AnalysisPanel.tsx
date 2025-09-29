import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, TrendingUp, Files, Download } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface AnalysisInsight {
  title: string
  description: string
  type: 'trend' | 'comparison' | 'anomaly'
  confidence: number
}

interface AnalysisPanelProps {
  formIds: string[]
  insights: AnalysisInsight[]
  onGenerateReport: () => void
}

export default function AnalysisPanel({ formIds, insights, onGenerateReport }: AnalysisPanelProps) {
  // //todo: remove mock functionality - mock chart data
  const chartData = [
    { category: 'Tax Forms', count: 5, confidence: 0.92 },
    { category: 'Applications', count: 3, confidence: 0.87 },
    { category: 'Surveys', count: 2, confidence: 0.94 },
    { category: 'Contracts', count: 1, confidence: 0.78 }
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'trend':
        return <TrendingUp className="w-4 h-4" />
      case 'comparison':
        return <Files className="w-4 h-4" />
      case 'anomaly':
        return <BarChart3 className="w-4 h-4" />
      default:
        return <BarChart3 className="w-4 h-4" />
    }
  }

  const getInsightColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-600 dark:text-green-400'
    if (confidence >= 0.7) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  return (
    <div className="space-y-6" data-testid="panel-analysis">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Cross-Document Analysis
            </CardTitle>
            <Badge variant="secondary">
              {formIds.length} documents
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'count' ? `${value} forms` : `${Math.round(Number(value) * 100)}%`,
                    name === 'count' ? 'Count' : 'Avg Confidence'
                  ]}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Key Insights</CardTitle>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                console.log('Generating analysis report')
                onGenerateReport()
              }}
              data-testid="button-generate-report"
            >
              <Download className="w-4 h-4 mr-1" />
              Generate Report
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div 
                key={index} 
                className="p-4 rounded-lg border hover-elevate"
                data-testid={`insight-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${getInsightColor(insight.confidence)} bg-current/10`}>
                    {getInsightIcon(insight.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${getInsightColor(insight.confidence)}`}
                    >
                      {Math.round(insight.confidence * 100)}% confidence
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}