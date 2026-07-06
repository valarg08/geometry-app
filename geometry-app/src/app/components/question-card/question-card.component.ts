import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Question } from '../../models/curriculum.model';
import { validateAnswer } from '../../utils/validate-answer.util';

@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './question-card.component.html',
  styleUrl: './question-card.component.scss',
})
export class QuestionCardComponent {
  @Input() question!: Question;
  @Input() number!: number;
  @Output() answered = new EventEmitter<boolean>();

  userAnswer = signal('');
  submitted = signal(false);
  isCorrect = signal<boolean | null>(null);

  selectOption(opt: string): void {
    if (!this.submitted()) this.userAnswer.set(opt);
  }

  submit(): void {
    if (!this.userAnswer()) return;
    const correct = validateAnswer(this.question, this.userAnswer());
    this.isCorrect.set(correct);
    this.submitted.set(true);
    this.answered.emit(correct);
  }
}
