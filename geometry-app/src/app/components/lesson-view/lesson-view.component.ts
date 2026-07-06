import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../models/curriculum.model';

@Component({
  selector: 'app-lesson-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lesson-view.component.html',
  styleUrl: './lesson-view.component.scss',
})
export class LessonViewComponent {
  @Input() section!: Section;
  @Output() startQuiz = new EventEmitter<void>();
}
