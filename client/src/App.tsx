import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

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

// Import API functions
import { uploadForm, getAllForms, getFormData } from "@/lib/api";
import type { FormData } from "@shared/schema";

function App() {
  const { toast } = useToast();
  const [forms, setForms] = useState<FormData[]>([]);
  const [selectedForm, setSelectedForm] = useState<string | null>(null);
  const [processingFiles, setProcessingFiles] = useState<Map<string, { name: string; stage: 'uploading' | 'extracting' | 'analyzing' | 'completed'; progress: number }>>(new Map());
  const [loading, setLoading] = useState(true);

  // Load forms on mount
  useEffect(() => {
    loadForms();
  }, []);

  // Poll for form updates
  useEffect(() => {
    const interval = setInterval(() => {
      loadForms();
    }, 3000); // Poll every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const loadForms = async () => {
    try {
      const allForms = await getAllForms();
      setForms(allForms);
      setLoading(false);

      // Update selected form data if needed
      if (selectedForm) {
        const updatedForm = allForms.find(f => f.id === selectedForm);
        if (!updatedForm || updatedForm.status === 'completed') {
          // Form completed, stop any processing animation
          setProcessingFiles(prev => {
            const next = new Map(prev);
            next.delete(selectedForm);
            return next;
          });
        }
      }
    } catch (error) {
      console.error('Error loading forms:', error);
      if (loading) {
        toast({
          title: "Error",
          description: "Failed to load forms",
          variant: "destructive",
        });
      }
    }
  };

  const handleFileUpload = async (files: File[]) => {
    for (const file of files) {
      try {
        // Start upload
        setProcessingFiles(prev => new Map(prev).set(file.name, {
          name: file.name,
          stage: 'uploading',
          progress: 30,
        }));

        const result = await uploadForm(file);
        
        // Update to extracting stage
        setProcessingFiles(prev => new Map(prev).set(file.name, {
          name: file.name,
          stage: 'extracting',
          progress: 60,
        }));

        toast({
          title: "Upload Successful",
          description: `${file.name} is being processed...`,
        });

        // Simulate progress updates
        setTimeout(() => {
          setProcessingFiles(prev => new Map(prev).set(file.name, {
            name: file.name,
            stage: 'analyzing',
            progress: 90,
          }));
        }, 1500);

        // Load forms to get the new one
        await loadForms();

      } catch (error) {
        console.error('Error uploading file:', error);
        setProcessingFiles(prev => {
          const next = new Map(prev);
          next.delete(file.name);
          return next;
        });
        
        toast({
          title: "Upload Failed",
          description: `Failed to upload ${file.name}`,
          variant: "destructive",
        });
      }
    }
  };

  const handleFormView = async (formId: string) => {
    setSelectedForm(formId);
    
    // Fetch full form data if not already loaded
    try {
      const formData = await getFormData(formId);
      setForms(prev => prev.map(f => f.id === formId ? formData : f));
    } catch (error) {
      console.error('Error loading form details:', error);
    }
  };

  const handleFormAnalyze = (formId: string) => {
    setSelectedForm(formId);
  };

  const selectedFormData = forms.find(f => f.id === selectedForm);
  const completedForms = forms.filter(f => f.status === 'completed');
  const processingFilesArray = Array.from(processingFiles.values());

  if (loading) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading your forms...</p>
            </div>
          </div>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header />
          
          <div className="container mx-auto p-6">
            {forms.length === 0 && processingFilesArray.length === 0 ? (
              <EmptyState onUploadClick={() => {}} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Panel - Form Library */}
                <div className="lg:col-span-1 space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4" data-testid="text-section-upload">Upload New Forms</h2>
                    <FileUploadZone 
                      onFileUpload={handleFileUpload}
                      isProcessing={processingFilesArray.length > 0}
                    />
                  </div>

                  {processingFilesArray.map((file) => (
                    <ProcessingStatus
                      key={file.name}
                      fileName={file.name}
                      stage={file.stage}
                      progress={file.progress}
                    />
                  ))}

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
                          onExport={() => {
                            const dataStr = JSON.stringify(selectedFormData.extractedFields, null, 2);
                            const blob = new Blob([dataStr], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `${selectedFormData.name}_extracted.json`;
                            a.click();
                            toast({
                              title: "Export Successful",
                              description: "Data exported as JSON",
                            });
                          }}
                          onHighlight={(field) => {
                            toast({
                              title: "Field Highlighted",
                              description: `Showing: ${field.label}`,
                            });
                          }}
                        />
                      ) : selectedFormData && selectedFormData.status === 'processing' ? (
                        <div className="text-center py-12 text-muted-foreground">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                          <p>Processing form...</p>
                        </div>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          Select a completed form to view extracted data
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="chat" className="mt-6">
                      <ChatInterface
                        formIds={completedForms.map(f => f.id)}
                      />
                    </TabsContent>
                    
                    <TabsContent value="analysis" className="mt-6">
                      <AnalysisPanel
                        formIds={completedForms.map(f => f.id)}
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
