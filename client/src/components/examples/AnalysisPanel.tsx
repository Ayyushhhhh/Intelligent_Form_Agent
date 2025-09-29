import AnalysisPanel from '../AnalysisPanel'

export default function AnalysisPanelExample() {
  const mockInsights = [
    {
      title: 'Consistent Tax Filing Pattern',
      description: 'All uploaded tax forms follow similar structure and show steady income growth.',
      type: 'trend' as const,
      confidence: 0.94
    },
    {
      title: 'Address Discrepancy Found',
      description: 'Two different addresses found across forms - may need verification.',
      type: 'anomaly' as const,
      confidence: 0.78
    },
    {
      title: 'Cross-Reference Match',
      description: 'Employee information matches across all employment forms.',
      type: 'comparison' as const,
      confidence: 0.91
    }
  ]

  return (
    <div className="p-6 max-w-4xl">
      <AnalysisPanel
        formIds={['form-1', 'form-2', 'form-3']}
        insights={mockInsights}
        onGenerateReport={() => console.log('Generate report')}
      />
    </div>
  )
}