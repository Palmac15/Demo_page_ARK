export interface ContactSubmission {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
}

const CONTACT_KEY = "ark:contact-submissions";
const CHAT_KEY = "ark:chat-messages";

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable (private mode or quota exceeded).
  }
}

export function getContactSubmissions(): ContactSubmission[] {
  return read<ContactSubmission[]>(CONTACT_KEY, []);
}

export function saveContactSubmission(
  input: Omit<ContactSubmission, "id" | "createdAt">,
): ContactSubmission {
  const submission: ContactSubmission = {
    ...input,
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  write(CONTACT_KEY, [submission, ...getContactSubmissions()].slice(0, 50));
  return submission;
}

export function getChatMessages(): ChatMessage[] {
  return read<ChatMessage[]>(CHAT_KEY, []);
}

export function appendChatMessage(
  input: Omit<ChatMessage, "id" | "createdAt">,
): ChatMessage {
  const message: ChatMessage = {
    ...input,
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  write(CHAT_KEY, [...getChatMessages(), message].slice(-100));
  return message;
}
