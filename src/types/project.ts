export interface Project {
  id: number;
  title: string;
  description: string;
  supervisorName?: string;
  status: "PLANNED" | "ONGOING" | "COMPLETED";
  startDate?: string;
  endDate?: string;
}

export interface Milestone {
  id: number;
  projectId: number;
  title: string;
  dueDate: string;
  status: "PENDING" | "IN_PROGRESS" | "DONE";
}

export interface DocumentItem {
  id: number;
  projectId: number;
  name: string;
  url: string;
  uploadedAt: string;
}
