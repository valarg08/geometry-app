import { Injectable, signal, computed } from '@angular/core';
import { ProgressMap, SectionProgress } from '../models/curriculum.model';

const STORAGE_KEY = 'geometry_progress';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private _progress = signal<ProgressMap>(this.load());

  readonly progress = this._progress.asReadonly();

  saveScore(sectionId: string, score: number, total: number): void {
    const entry: SectionProgress = {
      score,
      total,
      percent: Math.round((score / total) * 100),
      completedAt: new Date().toISOString(),
    };
    const updated = { ...this._progress(), [sectionId]: entry };
    this._progress.set(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  isCompleted(sectionId: string): boolean {
    return !!this._progress()[sectionId];
  }

  getScore(sectionId: string): SectionProgress | null {
    return this._progress()[sectionId] ?? null;
  }

  totalCompleted = computed(() => Object.keys(this._progress()).length);

  resetAll(): void {
    this._progress.set({});
    localStorage.removeItem(STORAGE_KEY);
  }

  private load(): ProgressMap {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  }
}
