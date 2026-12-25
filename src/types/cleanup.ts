export type SectionCode = 'overview' | 'cleanup' | 'schedule' | 'history';

export interface CatalogEntry {
  id: string;
  group: string;
  risky: boolean;
  label?: string;
  app?: string;
  bytes?: number;
}

export interface ItemResult {
  id: string;
  bytes: number;
  entries: string[];
  more: number;
  error?: string;
}

export interface Settings {
  temporaryDays: number;
  journalMb: number;
  notify: boolean;
}

export type ScheduleFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RuleSchedule {
  frequency: ScheduleFrequency;
  time: string;
  weekday?: number | null;
  day?: number | null;
  month?: number | null;
}

export interface CleanupRule {
  id: string;
  name: string;
  enabled: boolean;
  schedule: RuleSchedule;
  items: string[];
  next?: number | null;
}

export interface Cleanup {
  id: number;
  at: number;
  rule: string | null;
  freed: number;
  results: ItemResult[];
}

export interface Progress {
  running: boolean;
  rule: string | null;
  item: string | null;
  done: number;
  total: number;
}

export interface Overview {
  total: number;
  free: number;
  categories: { id: string; bytes: number }[];
  disks: { name: string; total: number; free: number }[];
  last: Cleanup | null;
}
