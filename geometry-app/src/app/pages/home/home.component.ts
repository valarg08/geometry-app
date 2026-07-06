import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';
import { Chapter } from '../../models/curriculum.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  curriculum = inject(CurriculumService);
  progress = inject(ProgressService);

  totalSections = computed(() =>
    this.curriculum.chapters.reduce((sum, c) => sum + c.sections.length, 0)
  );

  overallPercent = computed(() => {
    const total = this.totalSections();
    return total > 0 ? Math.round((this.progress.totalCompleted() / total) * 100) : 0;
  });

  chapterProgress(chapter: Chapter): { done: number; total: number; pct: number } {
    const total = chapter.sections.length;
    const done = chapter.sections.filter(s => this.progress.isCompleted(s.id)).length;
    return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  }

  firstIncompleteSection(chapter: Chapter): string | null {
    const s = chapter.sections.find(sec => !this.progress.isCompleted(sec.id));
    return s ? s.id : null;
  }
}
