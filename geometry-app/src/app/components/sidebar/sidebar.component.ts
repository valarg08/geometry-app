import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  curriculum = inject(CurriculumService);
  progress = inject(ProgressService);

  expandedChapters = signal<Set<string>>(new Set());

  toggleChapter(chapterId: string): void {
    const s = new Set(this.expandedChapters());
    s.has(chapterId) ? s.delete(chapterId) : s.add(chapterId);
    this.expandedChapters.set(s);
  }

  isExpanded(chapterId: string): boolean {
    return this.expandedChapters().has(chapterId);
  }

  isSectionDone(sectionId: string): boolean {
    return this.progress.isCompleted(sectionId);
  }

  chapterProgress(chapterId: string): string {
    const chapter = this.curriculum.getChapter(chapterId);
    if (!chapter) return '';
    const done = chapter.sections.filter(s => this.progress.isCompleted(s.id)).length;
    return `${done}/${chapter.sections.length}`;
  }
}
