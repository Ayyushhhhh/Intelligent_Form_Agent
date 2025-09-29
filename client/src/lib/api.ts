import { 
  type FormData, 
  type ChatMessage, 
  type AnalysisInsight 
} from "@shared/schema";

const API_BASE = '/api';

export async function uploadForm(file: File): Promise<{ formId: string; status: string; message: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/forms/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload form');
  }

  return response.json();
}

export async function getAllForms(): Promise<FormData[]> {
  const response = await fetch(`${API_BASE}/forms`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch forms');
  }

  return response.json();
}

export async function getFormData(formId: string): Promise<FormData> {
  const response = await fetch(`${API_BASE}/forms/${formId}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch form data');
  }

  return response.json();
}

export async function sendChatMessage(message: string, formIds: string[]): Promise<ChatMessage> {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, formIds }),
  });

  if (!response.ok) {
    throw new Error('Failed to send chat message');
  }

  const data = await response.json();
  return data.message;
}

export async function getChatHistory(formIds: string[]): Promise<ChatMessage[]> {
  const params = formIds.length > 0 ? `?formIds=${formIds.join(',')}` : '';
  const response = await fetch(`${API_BASE}/chat/history${params}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch chat history');
  }

  return response.json();
}

export async function getAnalysis(formIds: string[]): Promise<AnalysisInsight[]> {
  const response = await fetch(`${API_BASE}/analysis`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ formIds }),
  });

  if (!response.ok) {
    throw new Error('Failed to generate analysis');
  }

  const data = await response.json();
  return data.insights;
}
