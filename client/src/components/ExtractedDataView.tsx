import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, Download } from "lucide-react"
import ConfidenceIndicator from "@/components/ConfidenceIndicator"

interface ExtractedField {
  label: string
  value: string
  confidence: number
  position?: { x: number; y: number; width: number; height: number }
}

interface ExtractedDataViewProps {
  formId: string
  fields: ExtractedField[]
  onExport: () => void
  onHighlight: (field: ExtractedField) => void
}

export default function ExtractedDataView({ 
  formId, 
  fields, 
  onExport, 
  onHighlight 
}: ExtractedDataViewProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    console.log('Copied to clipboard:', text)
  }

  const averageConfidence = fields.reduce((sum, field) => sum + field.confidence, 0) / fields.length

  return (
    <Card data-testid={`view-extracted-data-${formId}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Extracted Data</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {fields.length} fields extracted
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ConfidenceIndicator confidence={averageConfidence} />
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => {
                console.log('Exporting data for form:', formId)
                onExport()
              }}
              data-testid={`button-export-${formId}`}
            >
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          {fields.map((field, index) => (
            <div 
              key={index} 
              className="group flex items-center justify-between p-3 rounded-lg border hover-elevate cursor-pointer"
              onClick={() => {
                console.log('Highlighting field:', field.label)
                onHighlight(field)
              }}
              data-testid={`field-${index}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-muted-foreground">
                    {field.label}
                  </span>
                  <ConfidenceIndicator confidence={field.confidence} size="sm" />
                </div>
                <p className="font-mono text-sm" data-testid={`field-value-${index}`}>
                  {field.value}
                </p>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation()
                  copyToClipboard(field.value)
                }}
                data-testid={`button-copy-${index}`}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}