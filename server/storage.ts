import { type Form, type FormData, type ChatMessage, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Form operations
  createForm(form: Omit<Form, 'id' | 'uploadedAt'>): Promise<Form>;
  getForm(id: string): Promise<Form | undefined>;
  getAllForms(): Promise<Form[]>;
  updateForm(id: string, updates: Partial<Form>): Promise<Form | undefined>;
  getFormData(id: string): Promise<FormData | undefined>;
  updateFormData(id: string, data: FormData): Promise<void>;
  
  // Chat operations
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatHistory(formIds: string[]): Promise<ChatMessage[]>;
  clearChatHistory(): Promise<void>;
}

export class MemStorage implements IStorage {
  private forms: Map<string, Form>;
  private formData: Map<string, FormData>;
  private chatMessages: ChatMessage[];

  constructor() {
    this.forms = new Map();
    this.formData = new Map();
    this.chatMessages = [];
  }

  async createForm(form: Omit<Form, 'id' | 'uploadedAt'>): Promise<Form> {
    const id = randomUUID();
    const newForm: Form = {
      ...form,
      id,
      uploadedAt: new Date().toISOString(),
    };
    this.forms.set(id, newForm);
    return newForm;
  }

  async getForm(id: string): Promise<Form | undefined> {
    return this.forms.get(id);
  }

  async getAllForms(): Promise<Form[]> {
    return Array.from(this.forms.values()).sort((a, b) => 
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }

  async updateForm(id: string, updates: Partial<Form>): Promise<Form | undefined> {
    const form = this.forms.get(id);
    if (!form) return undefined;
    
    const updatedForm = { ...form, ...updates };
    this.forms.set(id, updatedForm);
    return updatedForm;
  }

  async getFormData(id: string): Promise<FormData | undefined> {
    return this.formData.get(id);
  }

  async updateFormData(id: string, data: FormData): Promise<void> {
    this.formData.set(id, data);
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const newMessage: ChatMessage = {
      ...message,
      id: randomUUID(),
      timestamp: new Date().toISOString(),
    };
    this.chatMessages.push(newMessage);
    return newMessage;
  }

  async getChatHistory(formIds: string[]): Promise<ChatMessage[]> {
    if (formIds.length === 0) {
      return this.chatMessages;
    }
    
    return this.chatMessages.filter(msg => {
      if (!msg.formIds) return true;
      return msg.formIds.some(id => formIds.includes(id));
    });
  }

  async clearChatHistory(): Promise<void> {
    this.chatMessages = [];
  }
}

export const storage = new MemStorage();
