import { Injectable } from '@angular/core';
import { Chapter, Section } from '../models/curriculum.model';
import { CURRICULUM } from '../data/curriculum.data';

@Injectable({ providedIn: 'root' })
export class CurriculumService {
  readonly chapters: Chapter[] = CURRICULUM;

  getChapter(id: string): Chapter | undefined {
    return this.chapters.find(c => c.id === id);
  }

  getSection(sectionId: string): Section | undefined {
    for (const chapter of this.chapters) {
      const section = chapter.sections.find(s => s.id === sectionId);
      if (section) return section;
    }
    return undefined;
  }

  getSectionChapter(sectionId: string): Chapter | undefined {
    return this.chapters.find(c => c.sections.some(s => s.id === sectionId));
  }
}
