import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Import components
import Header from "@/components/Header";
import FileUploadZone from "@/components/FileUploadZone";
import FormCard from "@/components/FormCard";
import ExtractedDataView from "@/components/ExtractedDataView";
import ChatInterface from "@/components/ChatInterface";
import AnalysisPanel from "@/components/AnalysisPanel";
import EmptyState from "@/components/EmptyState";
import ProcessingStatus from "@/components/ProcessingStatus";
import SummaryCard from "@/components/SummaryCard";

interface FormData {
  id: string;
  name: string;
  type: string;
  status: 'processing' | 'completed' | 'error';
  uploadedAt: string;
  confidence?: number;
  extractedFields?: any[];
  summary?: any;
}

function App() {
  const [forms, setForms] = useState<FormData[]>([
    // //todo: remove mock functionality - Demo data for prototype
    {
      id: 'form-1',
      name: 'W-2_Tax_Form_2024.pdf',
      type: 'Tax Document',
      status: 'completed',
      uploadedAt: '2 hours ago',
      confidence: 0.92,
      extractedFields: [
        { label: 'Employee Name', value: 'John Smith', confidence: 0.95 },
        { label: 'SSN', value: '***-**-1234', confidence: 0.89 },
        { label: 'Employer', value: 'Tech Corp Inc.', confidence: 0.92 },
        { label: 'Annual Income', value: '$85,000', confidence: 0.98 },
        { label: 'Federal Tax Withheld', value: '$12,750', confidence: 0.91 }
      ],
      summary: {
        formType: 'W-2 Tax Form',
        keyFields: [
          { label: 'Employee', value: 'John Smith' },
          { label: 'Employer', value: 'Tech Corp Inc.' },
          { label: 'Year', value: '2024' },
          { label: 'Income', value: '$85,000' }
        ],
        dateProcessed: '2 hours ago',
        confidence: 0.92
      }
    },
    {
      id: 'form-2',
      name: 'Job_Application_Form.pdf',
      type: 'Application',
      status: 'completed',
      uploadedAt: '1 day ago',
      confidence: 0.87,
      extractedFields: [
        { label: 'Applicant Name', value: 'Sarah Johnson', confidence: 0.93 },
        { label: 'Position', value: 'Software Engineer', confidence: 0.95 },
        { label: 'Experience', value: '5 years', confidence: 0.88 },
        { label: 'Education', value: 'BS Computer Science', confidence: 0.90 }
      ],
      summary: {
        formType: 'Job Application',
        keyFields: [
          { label: 'Applicant', value: 'Sarah Johnson' },
          { label: 'Position', value: 'Software Engineer' },
          { label: 'Experience', value: '5 years' }
        ],
        dateProcessed: '1 day ago',
        confidence: 0.87
      }
    },
    {
      id: 'form-3',
      name: 'Processing_Form.pdf',
      type: 'Survey',
      status: 'processing',
      uploadedAt: '5 minutes ago'
    }
  ]);

  const [selectedForm, setSelectedForm] = useState<string | null>('form-1');
  const [processingFile, setProcessingFile] = useState<{ name: string; stage: any; progress: number } | null>(null);

  const handleFileUpload = (files: File[]) => {
    console.log('Files uploaded:', files.length);
    
    files.forEach((file, index) => {
      const newForm: FormData = {
        id: `form-${Date.now()}-${index}`,
        name: file.name,
        type: 'Unknown',
        status: 'processing',
        uploadedAt: 'Just now'
      };
      
      setForms(prev => [...prev, newForm]);
      
      // //todo: remove mock functionality - Simulate processing stages
      setProcessingFile({ name: file.name, stage: 'uploading', progress: 0 });
      
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setProcessingFile(null);
          
          // Update form to completed status
          setForms(prev => prev.map(form => 
            form.id === newForm.id 
              ? { ...form, status: 'completed' as const, confidence: 0.85 + Math.random() * 0.1 }
              : form
          ));
        }
        
        const stage = progress < 30 ? 'uploading' : progress < 70 ? 'extracting' : progress < 95 ? 'analyzing' : 'completed';
        setProcessingFile({ name: file.name, stage, progress });
      }, 800);
    });
  };

  const handleFormView = (formId: string) => {
    setSelectedForm(formId);
    console.log('Viewing form:', formId);
  };

  const handleFormAnalyze = (formId: string) => {
    setSelectedForm(formId);
    console.log('Analyzing form:', formId);
  };

  const mockInsights = [
    {
      title: 'Consistent Income Reporting',
      description: 'Tax documents show steady income growth over multiple years.',
      type: 'trend' as const,
      confidence: 0.94
    },
    {
      title: 'Cross-Document Validation',
      description: 'Employee information matches across all uploaded forms.',
      type: 'comparison' as const,
      confidence: 0.91
    },
    {
      title: 'Data Quality Alert',
      description: 'Some handwritten sections detected with lower confidence scores.',
      type: 'anomaly' as const,
      confidence: 0.78
    }
  ];

  const selectedFormData = forms.find(f => f.id === selectedForm);
  const completedForms = forms.filter(f => f.status === 'completed');

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header />
          
          <div className="container mx-auto p-6">
            {forms.length === 0 ? (
              <EmptyState onUploadClick={() => {/* Focus upload zone */}} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Panel - Form Library */}
                <div className="lg:col-span-1 space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4" data-testid="text-section-upload">Upload New Forms</h2>
                    <FileUploadZone 
                      onFileUpload={handleFileUpload}
                      isProcessing={!!processingFile}
                    />
                  </div>

                  {processingFile && (
                    <ProcessingStatus
                      fileName={processingFile.name}
                      stage={processingFile.stage}
                      progress={processingFile.progress}
                    />
                  )}

                  <div>
                    <h2 className="text-lg font-semibold mb-4" data-testid="text-section-forms">Your Forms ({forms.length})</h2>
                    <div className="space-y-3">
                      {forms.map((form) => (
                        <FormCard
                          key={form.id}
                          id={form.id}
                          name={form.name}
                          type={form.type}
                          status={form.status}
                          uploadedAt={form.uploadedAt}
                          confidence={form.confidence}
                          onView={handleFormView}
                          onAnalyze={handleFormAnalyze}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-2">
                  <Tabs defaultValue="details" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="details" data-testid="tab-details">Details</TabsTrigger>
                      <TabsTrigger value="chat" data-testid="tab-chat">FormMind Chat</TabsTrigger>
                      <TabsTrigger value="analysis" data-testid="tab-analysis">Analysis</TabsTrigger>
                      <TabsTrigger value="summary" data-testid="tab-summary">Summary</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="details" className="mt-6">
                      {selectedFormData && selectedFormData.extractedFields ? (
                        <ExtractedDataView
                          formId={selectedFormData.id}
                          fields={selectedFormData.extractedFields}
                          onExport={() => console.log('Export data for', selectedFormData.id)}
                          onHighlight={(field) => console.log('Highlight field:', field.label)}
                        />
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          Select a completed form to view extracted data
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="chat" className="mt-6">
                      <ChatInterface
                        formIds={completedForms.map(f => f.id)}
                        onSendMessage={(message) => console.log('Chat message:', message)}
                      />
                    </TabsContent>
                    
                    <TabsContent value="analysis" className="mt-6">
                      <AnalysisPanel
                        formIds={completedForms.map(f => f.id)}
                        insights={mockInsights}
                        onGenerateReport={() => console.log('Generate comprehensive report')}
                      />
                    </TabsContent>
                    
                    <TabsContent value="summary" className="mt-6">
                      <div className="grid gap-4">
                        {completedForms.map((form) => (
                          form.summary && (
                            <SummaryCard
                              key={form.id}
                              formId={form.id}
                              summary={form.summary}
                              onViewDetails={handleFormView}
                            />
                          )
                        ))}
                        {completedForms.length === 0 && (
                          <div className="text-center py-12 text-muted-foreground">
                            No completed forms available for summary
                          </div>
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            )}
          </div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;