import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';
import { QuizViewComponent } from '../../components/quiz-view/quiz-view.component';
import { Chapter } from '../../models/curriculum.model';

@Component({
  selector: 'app-unit-test',
  standalone: true,
  imports: [CommonModule, RouterLink, QuizViewComponent],
  templateUrl: './unit-test.component.html',
  styleUrl: './unit-test.component.scss',
})
export class UnitTestComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  curriculum = inject(CurriculumService);
  progress = inject(ProgressService);

  chapter = signal<Chapter | null>(null);
  testScore = signal<{ score: number; total: number } | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('chapterId') ?? '';
      this.chapter.set(this.curriculum.getChapter(id) ?? null);
      this.testScore.set(null);
    });
  }

  backHome(): void { this.router.navigate(['/']); }

  onTestCompleted(result: { score: number; total: number }): void {
    const ch = this.chapter();
    if (ch) {
      this.progress.saveScore(`unit-test-${ch.id}`, result.score, result.total);
    }
    this.testScore.set(result);
  }
}
