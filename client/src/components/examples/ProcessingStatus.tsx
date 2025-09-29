import ProcessingStatus from '../ProcessingStatus'

export default function ProcessingStatusExample() {
  return (
    <div className="p-6 space-y-4 max-w-lg">
      <ProcessingStatus
        fileName="application-form.pdf"
        stage="uploading"
        progress={25}
      />
      <ProcessingStatus
        fileName="tax-document.pdf"
        stage="extracting"
        progress={65}
      />
      <ProcessingStatus
        fileName="survey-form.pdf"
        stage="analyzing"
        progress={85}
      />
      <ProcessingStatus
        fileName="contract.pdf"
        stage="completed"
        progress={100}
      />
    </div>
  )
}