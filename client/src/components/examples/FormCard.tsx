import FormCard from '../FormCard'

export default function FormCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <FormCard
        id="form-1"
        name="W-2 Tax Form 2024.pdf"
        type="Tax Document"
        status="completed"
        uploadedAt="2 hours ago"
        confidence={0.92}
        onView={(id) => console.log('View form:', id)}
        onAnalyze={(id) => console.log('Analyze form:', id)}
      />
    </div>
  )
}