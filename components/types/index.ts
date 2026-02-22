// src/types/index.ts

export type UserRole = "admin" | "notary" | "customer";

export type CaseStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "PROCESSING"
  | "PENDING_SIGN"
  | "SIGNED"
  | "COMPLETED"
  | "REJECTED"
  | "CANCELLED";

export type CaseType =
  | "CONTRACT"
  | "WILL"
  | "POWER_OF_ATTORNEY"
  | "REAL_ESTATE"
  | "BUSINESS"
  | "OTHER";

export interface Case {
  id: number;
  caseNumber: string;
  title: string;
  type: CaseType;
  status: CaseStatus;
  customerName: string;
  notaryName?: string;
  fee?: number;
  feePaid: boolean;
  aiAnalyzedAt?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Appointment {
  id: number;
  customerName: string;
  type: string;
  scheduledAt: string;
  status: "SCHEDULED" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
}

export interface Notification {
  id: number;
  icon: string;
  iconBg: string;
  message: string;
  time: string;
  isRead: boolean;
}

export interface StatCard {
  label: string;
  value: string | number;
  sub: string;
  icon: string;
  color: "navy" | "amber" | "green" | "blue";
}
