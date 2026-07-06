import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Question } from '../../models/curriculum.model';
import { QuestionCardComponent } from '../question-card/question-card.component';

@Component({
  selector: 'app-quiz-view',
  standalone: true,
  imports: [CommonModule, QuestionCardComponent],
  templateUrl: './quiz-view.component.html',
  styleUrl: './quiz-view.component.scss',
})
export class QuizViewComponent {
  @Input() questions: Question[] = [];
  @Input() title = 'Section Quiz';
  @Output() quizCompleted = new EventEmitter<{ score: number; total: number }>();
  @Output() backToLesson = new EventEmitter<void>();

  answers = signal<boolean[]>([]);
  quizDone = signal(false);

  score = computed(() => this.answers().filter(Boolean).length);

  onAnswered(index: number, correct: boolean): void {
    const current = [...this.answers()];
    current[index] = correct;
    this.answers.set(current);
    if (this.answers().length === this.questions.length) {
      this.quizDone.set(true);
      this.quizCompleted.emit({ score: this.score(), total: this.questions.length });
    }
  }

  get allAnswered(): boolean {
    return this.answers().length === this.questions.length;
  }

  get percentage(): number {
    if (!this.questions.length) return 0;
    return Math.round((this.score() / this.questions.length) * 100);
  }

  get grade(): string {
    const p = this.percentage;
    if (p >= 90) return 'A';
    if (p >= 80) return 'B';
    if (p >= 70) return 'C';
    if (p >= 60) return 'D';
    return 'F';
  }
}
