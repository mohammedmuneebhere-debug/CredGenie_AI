/**
 * api.ts — Thin API client for CredGenie AI backend
 * All calls are prefixed with /api which Vite proxies to http://localhost:8000
 */

const BASE = '/api';

export interface UploadResponse {
  job_id: string;
  status: string;
  filename: string;
  score: number;
  verdict: string;
}

export interface AnalysisResult {
  job_id: string;
  status: string;
  score: number;
  verdict: string;
  company?: string;
  data: {
    financials?: Record<string, any>;
    ratios?: Record<string, number>;
    components?: Record<string, { weight: number; score: number }>;
  };
  flags: Array<{ type: string; severity: string; message: string }>;
}

export async function uploadDocument(file: File): Promise<UploadResponse> {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(`${BASE}/upload`, { method: 'POST', body: fd });
  if (!res.ok) throw new Error(`Upload failed: ${res.statusText}`);
  return res.json();
}

export async function getAnalysis(jobId: string): Promise<AnalysisResult> {
  const res = await fetch(`${BASE}/analysis/${jobId}`);
  if (!res.ok) throw new Error(`Analysis fetch failed: ${res.statusText}`);
  return res.json();
}

export async function getDemoAnalysis(): Promise<AnalysisResult> {
  const res = await fetch(`${BASE}/demo/analysis`);
  if (!res.ok) throw new Error(`Demo analysis fetch failed: ${res.statusText}`);
  return res.json();
}
