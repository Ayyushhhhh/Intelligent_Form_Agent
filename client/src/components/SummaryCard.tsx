import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Clock, User, Building } from "lucide-react"
import ConfidenceIndicator from "@/components/ConfidenceIndicator"

interface FormSummary {
  formType: string
  keyFields: { label: string; value: string }[]
  dateProcessed: string
  confidence: number
}

interface SummaryCardProps {
  formId: string
  summary: FormSummary
  onViewDetails: (formId: string) => void
}

export default function SummaryCard({ formId, summary, onViewDetails }: SummaryCardProps) {
  const getFormIcon = (type: string) => {
    if (type.toLowerCase().includes('tax')) return <FileText className="w-5 h-5 text-green-600" />
    if (type.toLowerCase().includes('application')) return <User className="w-5 h-5 text-blue-600" />
    if (type.toLowerCase().includes('contract')) return <Building className="w-5 h-5 text-purple-600" />
    return <FileText className="w-5 h-5 text-gray-600" />
  }

  return (
    <Card className="hover-elevate" data-testid={`summary-${formId}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-muted">
              {getFormIcon(summary.formType)}
            </div>
            <div>
              <CardTitle className="text-base" data-testid={`text-form-type-${formId}`}>
                {summary.formType}
              </CardTitle>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{summary.dateProcessed}</span>
              </div>
            </div>
          </div>
          <ConfidenceIndicator confidence={summary.confidence} size="sm" />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Key Information</h4>
          <div className="space-y-1">
            {summary.keyFields.slice(0, 3).map((field, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">{field.label}:</span>
                <span className="font-mono" data-testid={`field-${index}-${formId}`}>
                  {field.value}
                </span>
              </div>
            ))}
            {summary.keyFields.length > 3 && (
              <div className="text-xs text-muted-foreground">
                +{summary.keyFields.length - 3} more fields
              </div>
            )}
          </div>
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => {
            console.log('Viewing details for form:', formId)
            onViewDetails(formId)
          }}
          data-testid={`button-view-details-${formId}`}
        >
          View Full Details
        </Button>
      </CardContent>
    </Card>
  )
}