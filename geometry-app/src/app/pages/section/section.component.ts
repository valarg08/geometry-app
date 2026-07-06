import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';
import { LessonViewComponent } from '../../components/lesson-view/lesson-view.component';
import { QuizViewComponent } from '../../components/quiz-view/quiz-view.component';
import { Section, Chapter } from '../../models/curriculum.model';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [CommonModule, RouterLink, LessonViewComponent, QuizViewComponent],
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
})
export class SectionComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  curriculum = inject(CurriculumService);
  progress = inject(ProgressService);

  section = signal<Section | null>(null);
  chapter = signal<Chapter | null>(null);
  showQuiz = signal(false);

  prevSectionId = signal<string | null>(null);
  nextSectionId = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('sectionId') ?? '';
      const sec = this.curriculum.getSection(id) ?? null;
      const ch = this.curriculum.getSectionChapter(id) ?? null;
      this.section.set(sec);
      this.chapter.set(ch);
      this.showQuiz.set(false);
      this.computeNeighbors(id, ch);
    });
  }

  private computeNeighbors(sectionId: string, chapter: Chapter | null): void {
    if (!chapter) { this.prevSectionId.set(null); this.nextSectionId.set(null); return; }
    const allSections = this.curriculum.chapters.flatMap(c => c.sections);
    const idx = allSections.findIndex(s => s.id === sectionId);
    this.prevSectionId.set(idx > 0 ? allSections[idx - 1].id : null);
    this.nextSectionId.set(idx < allSections.length - 1 ? allSections[idx + 1].id : null);
  }

  onQuizCompleted(result: { score: number; total: number }): void {
    const sec = this.section();
    if (sec) {
      this.progress.saveScore(sec.id, result.score, result.total);
    }
  }

  navigateNext(): void {
    const nextId = this.nextSectionId();
    if (nextId) this.router.navigate(['/section', nextId]);
  }
}
