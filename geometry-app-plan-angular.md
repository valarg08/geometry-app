# High School Geometry Interactive Teaching & Testing App
## Step-by-Step Build Plan — Angular 19

**Book:** Big Ideas Math – Geometry (bim.easyaccessmaterials.com)  
**Stack:** Angular 19, Angular CLI, Angular Router, Signals, RxJS, SCSS  
**Storage:** localStorage (via Angular Service)

---

## Overview of the App

The app will:
1. Present each chapter as a **Unit** with collapsible sub-units (sections)
2. Show **Lesson content** (key concepts, definitions, worked examples) per section
3. Offer a **Section Quiz** and a **Unit Test** with multiple-choice and short-answer questions
4. Validate answers instantly — show ✓ or ✗
5. For wrong answers: reveal the correct answer + a step-by-step explanation
6. Track **student progress** (scores, completion status) persistently via localStorage

---

## Phase 1 — Content Extraction & Structuring

### Step 1.1 — Curriculum Map (Big Ideas Math Geometry — 11 Chapters)

| Chapter | Title | Key Sections |
|---------|-------|-------------|
| 1 | Basics of Geometry | Points/Lines/Planes, Measuring Segments, Midpoint & Distance, Perimeter & Area, Measuring Angles, Angle Pairs |
| 2 | Reasoning and Proofs | Conditional Statements, Inductive & Deductive Reasoning, Postulates & Diagrams, Algebraic Reasoning, Proofs |
| 3 | Parallel & Perpendicular Lines | Pairs of Lines & Angles, Parallel Lines & Transversals, Proofs, Equations of Lines |
| 4 | Transformations | Translations, Reflections, Rotations, Congruence, Dilations, Similarity |
| 5 | Congruent Triangles | Angles of Triangles, Congruent Polygons, SAS/SSS/ASA/AAS, Isosceles & Equilateral, Coordinate Proofs |
| 6 | Relationships Within Triangles | Bisectors, Triangle Centers, Midsegment Theorem, Triangle Inequalities |
| 7 | Quadrilaterals & Polygons | Polygon Angles, Parallelograms, Special Parallelograms, Trapezoids & Kites |
| 8 | Similarity | Similar Polygons, AA/SSS/SAS Similarity, Proportionality Theorems |
| 9 | Right Triangles & Trigonometry | Pythagorean Theorem, Special Right Triangles, sin/cos/tan, Law of Sines/Cosines |
| 10 | Circles | Tangents/Chords/Secants, Arc Measures, Inscribed Angles, Segment Relationships, Coordinate Plane |
| 11 | Area, Circumference & Volume | Arc Length, Areas, 3D Figures, Volumes & Surface Areas |

### Step 1.2 — Extract Content from the Book

**Option A (Recommended) — PDF Upload to Claude:**
1. Download each chapter PDF from bim.easyaccessmaterials.com (select "Common Core High School" → Geometry)
2. Upload to Claude and ask it to extract: key terms, theorems, worked examples, and practice problems with answers
3. Output as a TypeScript data file (see Step 1.3)

**Option B — AI-Generated Content:**
For each section, prompt Claude:
> "Generate lesson content for Big Ideas Math Geometry, Section 3.2: Parallel Lines and Transversals. Include 5 key terms with definitions, 3 theorems, 2 worked examples with step-by-step solutions, and 10 quiz questions (multiple-choice and short-answer) with correct answers and explanations. Format as a TypeScript object matching the Section interface."

### Step 1.3 — TypeScript Data Model

```typescript
// src/app/models/curriculum.model.ts

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface Theorem {
  name: string;
  statement: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  solution: string;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'short-answer';
  question: string;
  options?: string[];           // only for multiple-choice
  correctAnswer: string;
  keywords?: string[];          // for short-answer keyword matching
  explanation: string;
}

export interface Lesson {
  objectives: string[];
  keyTerms: KeyTerm[];
  theorems: Theorem[];
  workedExamples: WorkedExample[];
}

export interface Section {
  id: string;
  sectionNumber: string;
  sectionTitle: string;
  lesson: Lesson;
  quiz: Question[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  sections: Section[];
  unitTest: Question[];    // 20–25 questions drawn from all sections
}

export interface SectionProgress {
  score: number;
  total: number;
  percent: number;
  completedAt: string;
}

export type ProgressMap = Record<string, SectionProgress>;
```

---

## Phase 2 — Project Setup

### Step 2.1 — Install Angular CLI & Create Project

```bash
# Install latest Angular CLI globally
npm install -g @angular/cli

# Create new standalone Angular project (no NgModules)
ng new geometry-app --routing --style=scss --standalone

cd geometry-app

# Add Angular Material (optional but recommended for clean UI)
ng add @angular/material
```

> Angular 19 uses **standalone components** by default — no `NgModule` required.

### Step 2.2 — Folder Structure

```
geometry-app/
├── src/
│   └── app/
│       ├── models/
│       │   └── curriculum.model.ts        ← all TypeScript interfaces
│       ├── data/
│       │   ├── curriculum.data.ts         ← master data export
│       │   ├── chapter1.data.ts
│       │   ├── chapter2.data.ts
│       │   └── ...
│       ├── services/
│       │   ├── progress.service.ts        ← localStorage read/write
│       │   └── curriculum.service.ts      ← provides chapter/section data
│       ├── components/
│       │   ├── sidebar/
│       │   │   ├── sidebar.component.ts
│       │   │   ├── sidebar.component.html
│       │   │   └── sidebar.component.scss
│       │   ├── dashboard/
│       │   ├── lesson-view/
│       │   ├── quiz-view/
│       │   ├── question-card/
│       │   ├── unit-test/
│       │   ├── score-summary/
│       │   └── progress-bar/
│       ├── pages/
│       │   ├── home/home.component.ts     ← dashboard page
│       │   └── section/section.component.ts ← lesson + quiz page
│       ├── app.component.ts
│       ├── app.component.html
│       └── app.routes.ts                  ← Angular Router config
├── angular.json
└── package.json
```

### Step 2.3 — Configure Routes

```typescript
// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'section/:sectionId',
    loadComponent: () =>
      import('./pages/section/section.component').then(m => m.SectionComponent),
  },
  {
    path: 'unit-test/:chapterId',
    loadComponent: () =>
      import('./components/unit-test/unit-test.component').then(m => m.UnitTestComponent),
  },
  { path: '**', redirectTo: '' },
];
```

---

## Phase 3 — Services

### Step 3.1 — ProgressService (localStorage)

```typescript
// src/app/services/progress.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { ProgressMap, SectionProgress } from '../models/curriculum.model';

const STORAGE_KEY = 'geometry_progress';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  // Angular Signal — reactive, no RxJS needed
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

  private load(): ProgressMap {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  }
}
```

### Step 3.2 — CurriculumService

```typescript
// src/app/services/curriculum.service.ts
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
}
```

### Step 3.3 — Answer Validation Utility

```typescript
// src/app/utils/validate-answer.util.ts
import { Question } from '../models/curriculum.model';

export function validateAnswer(question: Question, userAnswer: string): boolean {
  const trimmed = userAnswer.trim();

  if (question.type === 'multiple-choice') {
    return trimmed === question.correctAnswer.trim();
  }

  // Short-answer: check exact match OR keyword coverage
  const lower = trimmed.toLowerCase();
  const exactMatch = lower.includes(question.correctAnswer.toLowerCase());

  if (exactMatch) return true;

  if (question.keywords?.length) {
    const matched = question.keywords.filter(kw =>
      lower.includes(kw.toLowerCase())
    ).length;
    return matched >= Math.ceil(question.keywords.length * 0.6);
  }

  return false;
}
```

---

## Phase 4 — Components

### Step 4.1 — QuestionCardComponent

```typescript
// src/app/components/question-card/question-card.component.ts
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

  submit(): void {
    const correct = validateAnswer(this.question, this.userAnswer());
    this.isCorrect.set(correct);
    this.submitted.set(true);
    this.answered.emit(correct);
  }
}
```

```html
<!-- question-card.component.html -->
<div class="question-card">
  <p class="question-number">Question {{ number }}</p>
  <p class="question-text">{{ question.question }}</p>

  <!-- Multiple Choice -->
  @if (question.type === 'multiple-choice') {
    <div class="options">
      @for (opt of question.options; track opt) {
        <label
          class="option"
          [class.correct]="submitted() && opt === question.correctAnswer"
          [class.wrong]="submitted() && opt === userAnswer() && !isCorrect()">
          <input
            type="radio"
            [name]="question.id"
            [value]="opt"
            [disabled]="submitted()"
            (change)="userAnswer.set(opt)"
          />
          {{ opt }}
        </label>
      }
    </div>
  }

  <!-- Short Answer -->
  @if (question.type === 'short-answer') {
    <textarea
      rows="3"
      [disabled]="submitted()"
      [(ngModel)]="userAnswer"
      placeholder="Type your answer here...">
    </textarea>
  }

  @if (!submitted()) {
    <button [disabled]="!userAnswer()" (click)="submit()">Submit Answer</button>
  }

  <!-- Feedback -->
  @if (submitted()) {
    <div class="feedback" [class.correct]="isCorrect()" [class.incorrect]="!isCorrect()">
      @if (isCorrect()) {
        <p>✅ Correct!</p>
      } @else {
        <p>❌ Incorrect</p>
        <p><strong>Correct Answer:</strong> {{ question.correctAnswer }}</p>
        <div class="explanation">
          <strong>Explanation:</strong> {{ question.explanation }}
        </div>
      }
    </div>
  }
</div>
```

> Note: Angular 19 uses `@if`, `@for`, `@switch` (the new control flow syntax — no `*ngIf` or `*ngFor` directives needed).

### Step 4.2 — LessonViewComponent

```typescript
// src/app/components/lesson-view/lesson-view.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section } from '../../models/curriculum.model';

@Component({
  selector: 'app-lesson-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lesson-view.component.html',
})
export class LessonViewComponent {
  @Input() section!: Section;
  @Output() startQuiz = new EventEmitter<void>();
}
```

```html
<!-- lesson-view.component.html -->
<div class="lesson-view">
  <h1>{{ section.sectionNumber }} — {{ section.sectionTitle }}</h1>

  <section class="objectives">
    <h2>Learning Objectives</h2>
    <ul>
      @for (obj of section.lesson.objectives; track obj) {
        <li>{{ obj }}</li>
      }
    </ul>
  </section>

  <section class="key-terms">
    <h2>Key Terms & Definitions</h2>
    @for (kt of section.lesson.keyTerms; track kt.term) {
      <div class="term-card">
        <strong>{{ kt.term }}:</strong> {{ kt.definition }}
      </div>
    }
  </section>

  @if (section.lesson.theorems.length > 0) {
    <section class="theorems">
      <h2>Theorems & Postulates</h2>
      @for (t of section.lesson.theorems; track t.name) {
        <div class="theorem-card">
          <strong>{{ t.name }}:</strong> {{ t.statement }}
        </div>
      }
    </section>
  }

  <section class="examples">
    <h2>Worked Examples</h2>
    @for (ex of section.lesson.workedExamples; track $index) {
      <div class="example-card">
        <p><strong>Problem:</strong> {{ ex.problem }}</p>
        <ol>
          @for (step of ex.steps; track $index) {
            <li>{{ step }}</li>
          }
        </ol>
        <p class="solution"><strong>Answer:</strong> {{ ex.solution }}</p>
      </div>
    }
  </section>

  <button class="start-quiz-btn" (click)="startQuiz.emit()">
    Take Section Quiz →
  </button>
</div>
```

### Step 4.3 — QuizViewComponent

```typescript
// src/app/components/quiz-view/quiz-view.component.ts
import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuestionCardComponent } from '../question-card/question-card.component';
import { Section } from '../../models/curriculum.model';

@Component({
  selector: 'app-quiz-view',
  standalone: true,
  imports: [CommonModule, QuestionCardComponent],
  templateUrl: './quiz-view.component.html',
})
export class QuizViewComponent {
  @Input() section!: Section;
  @Output() quizComplete = new EventEmitter<{ score: number; total: number }>();

  answers = signal<boolean[]>([]);
  finished = signal(false);

  onAnswer(isCorrect: boolean): void {
    this.answers.update(prev => [...prev, isCorrect]);
  }

  finish(): void {
    this.finished.set(true);
    const score = this.answers().filter(Boolean).length;
    this.quizComplete.emit({ score, total: this.section.quiz.length });
  }

  get allAnswered(): boolean {
    return this.answers().length === this.section.quiz.length;
  }

  get score(): number {
    return this.answers().filter(Boolean).length;
  }
}
```

```html
<!-- quiz-view.component.html -->
<div class="quiz-view">
  @if (!finished()) {
    <h2>Quiz: {{ section.sectionTitle }}</h2>
    @for (q of section.quiz; track q.id; let i = $index) {
      <app-question-card
        [question]="q"
        [number]="i + 1"
        (answered)="onAnswer($event)">
      </app-question-card>
    }
    @if (allAnswered) {
      <button class="finish-btn" (click)="finish()">See Results</button>
    }
  } @else {
    <div class="score-summary">
      <h2>Quiz Complete!</h2>
      <p class="score">{{ score }} / {{ section.quiz.length }} correct</p>
      <p class="percent">{{ (score / section.quiz.length * 100) | number:'1.0-0' }}%</p>
      @if (score === section.quiz.length) {
        <p class="perfect">🎉 Perfect score!</p>
      }
    </div>
  }
</div>
```

### Step 4.4 — SidebarComponent

```typescript
// src/app/components/sidebar/sidebar.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  curriculum = inject(CurriculumService);
  progress = inject(ProgressService);

  chapters = this.curriculum.chapters;
  expandedChapters = new Set<string>();

  toggleChapter(id: string): void {
    this.expandedChapters.has(id)
      ? this.expandedChapters.delete(id)
      : this.expandedChapters.add(id);
  }
}
```

```html
<!-- sidebar.component.html -->
<nav class="sidebar">
  <div class="logo">📐 Geometry</div>

  @for (chapter of chapters; track chapter.id) {
    <div class="chapter">
      <button class="chapter-header" (click)="toggleChapter(chapter.id)">
        Ch {{ chapter.number }}: {{ chapter.title }}
        <span class="chevron">{{ expandedChapters.has(chapter.id) ? '▼' : '▶' }}</span>
      </button>

      @if (expandedChapters.has(chapter.id)) {
        <div class="sections">
          @for (section of chapter.sections; track section.id) {
            <a
              class="section-link"
              [routerLink]="['/section', section.id]"
              routerLinkActive="active">
              {{ section.sectionNumber }} {{ section.sectionTitle }}
              @if (progress.isCompleted(section.id)) {
                <span class="badge">{{ progress.getScore(section.id)?.percent }}%</span>
              }
            </a>
          }
          <a class="unit-test-link" [routerLink]="['/unit-test', chapter.id]">
            📋 Unit Test
          </a>
        </div>
      }
    </div>
  }
</nav>
```

### Step 4.5 — DashboardComponent (Home Page)

```typescript
// src/app/pages/home/home.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  curriculum = inject(CurriculumService);
  progressService = inject(ProgressService);

  chapters = this.curriculum.chapters;

  getSectionsDone(chapterId: string): number {
    const chapter = this.curriculum.getChapter(chapterId)!;
    return chapter.sections.filter(s => this.progressService.isCompleted(s.id)).length;
  }

  getAvgScore(chapterId: string): number {
    const chapter = this.curriculum.getChapter(chapterId)!;
    const done = chapter.sections.filter(s => this.progressService.isCompleted(s.id));
    if (!done.length) return 0;
    const total = done.reduce((sum, s) => sum + (this.progressService.getScore(s.id)?.percent ?? 0), 0);
    return Math.round(total / done.length);
  }

  getChapterPercent(chapterId: string): number {
    const chapter = this.curriculum.getChapter(chapterId)!;
    return Math.round((this.getSectionsDone(chapterId) / chapter.sections.length) * 100);
  }
}
```

```html
<!-- home.component.html -->
<div class="dashboard">
  <h1>My Progress</h1>
  <p class="subtitle">{{ progressService.totalCompleted() }} sections completed</p>

  @for (chapter of chapters; track chapter.id) {
    <div class="chapter-card">
      <h3>Ch {{ chapter.number }}: {{ chapter.title }}</h3>
      <div class="progress-bar">
        <div class="fill" [style.width.%]="getChapterPercent(chapter.id)"></div>
      </div>
      <p>
        {{ getSectionsDone(chapter.id) }}/{{ chapter.sections.length }} sections complete
        · Avg score: {{ getAvgScore(chapter.id) }}%
      </p>
    </div>
  }
</div>
```

### Step 4.6 — SectionPageComponent

```typescript
// src/app/pages/section/section.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CurriculumService } from '../../services/curriculum.service';
import { ProgressService } from '../../services/progress.service';
import { LessonViewComponent } from '../../components/lesson-view/lesson-view.component';
import { QuizViewComponent } from '../../components/quiz-view/quiz-view.component';
import { Section } from '../../models/curriculum.model';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [CommonModule, LessonViewComponent, QuizViewComponent],
  templateUrl: './section.component.html',
})
export class SectionComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private curriculum = inject(CurriculumService);
  private progressService = inject(ProgressService);

  section = signal<Section | null>(null);
  mode = signal<'lesson' | 'quiz'>('lesson');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('sectionId')!;
    this.section.set(this.curriculum.getSection(id) ?? null);
  }

  onQuizComplete(result: { score: number; total: number }): void {
    const sec = this.section();
    if (sec) {
      this.progressService.saveScore(sec.id, result.score, result.total);
    }
    this.mode.set('lesson');
  }
}
```

```html
<!-- section.component.html -->
<div class="section-page">
  @if (section()) {
    @if (mode() === 'lesson') {
      <app-lesson-view
        [section]="section()!"
        (startQuiz)="mode.set('quiz')">
      </app-lesson-view>
    } @else {
      <app-quiz-view
        [section]="section()!"
        (quizComplete)="onQuizComplete($event)">
      </app-quiz-view>
    }
  } @else {
    <p>Section not found.</p>
  }
</div>
```

---

## Phase 5 — App Shell

### Step 5.1 — AppComponent

```typescript
// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  template: `
    <div class="app-layout">
      <app-sidebar />
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .app-layout { display: flex; height: 100vh; }
    .main-content { flex: 1; overflow-y: auto; padding: 2rem; background: #f8f9fa; }
  `]
})
export class AppComponent {}
```

### Step 5.2 — Bootstrap with provideRouter

```typescript
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)],
}).catch(console.error);
```

---

## Phase 6 — Sample Data File (Chapter 1, Section 1)

```typescript
// src/app/data/chapter1.data.ts
import { Chapter } from '../models/curriculum.model';

export const CHAPTER_1: Chapter = {
  id: 'ch1',
  number: 1,
  title: 'Basics of Geometry',
  unitTest: [], // filled in later
  sections: [
    {
      id: 'ch1-s1',
      sectionNumber: '1.1',
      sectionTitle: 'Points, Lines, and Planes',
      lesson: {
        objectives: [
          'Understand and use undefined geometric terms',
          'Name and identify points, lines, and planes',
        ],
        keyTerms: [
          { term: 'Point', definition: 'A location in space with no dimension, represented by a dot.' },
          { term: 'Line', definition: 'A set of infinitely many points extending in two directions with no thickness.' },
          { term: 'Plane', definition: 'A flat surface extending infinitely in all directions with no thickness.' },
          { term: 'Collinear', definition: 'Points that lie on the same line.' },
          { term: 'Coplanar', definition: 'Points that lie in the same plane.' },
        ],
        theorems: [
          { name: 'Postulate 1.1', statement: 'Through any two points there exists exactly one line.' },
          { name: 'Postulate 1.2', statement: 'A line contains at least two points.' },
          { name: 'Postulate 1.3', statement: 'Through any three noncollinear points there exists exactly one plane.' },
        ],
        workedExamples: [
          {
            problem: 'Name three collinear points in a figure where A, B, and C lie on line m, and D is not on the line.',
            steps: [
              'Identify the line in the figure.',
              'List all points that lie on that line.',
              'Points on the same line are collinear.',
            ],
            solution: 'Points A, B, and C are collinear because they all lie on line m. Point D is noncollinear.',
          },
        ],
      },
      quiz: [
        {
          id: 'ch1-s1-q1',
          type: 'multiple-choice',
          question: 'How many points are needed to define exactly one line?',
          options: ['1', '2', '3', '4'],
          correctAnswer: '2',
          explanation: 'Postulate 1.1 states that through any two points there exists exactly one line. One point alone cannot define a direction, and three points may or may not all lie on the same line.',
        },
        {
          id: 'ch1-s1-q2',
          type: 'multiple-choice',
          question: 'Points that lie on the same line are called:',
          options: ['Coplanar', 'Collinear', 'Congruent', 'Concurrent'],
          correctAnswer: 'Collinear',
          explanation: '"Collinear" comes from Latin "co" (together) + "linear" (line). Points are collinear when they share the same line.',
        },
        {
          id: 'ch1-s1-q3',
          type: 'short-answer',
          question: 'What is the difference between a line and a line segment?',
          correctAnswer: 'A line extends infinitely in both directions, while a line segment has two endpoints and a finite length.',
          keywords: ['endpoints', 'infinite', 'finite', 'segment'],
          explanation: 'A line has no endpoints — it continues forever in both directions. A segment is a portion of a line with two defined endpoints and a measurable length.',
        },
      ],
    },
    // Add sections 1.2 through 1.6 following the same pattern...
  ],
};
```

```typescript
// src/app/data/curriculum.data.ts
import { Chapter } from '../models/curriculum.model';
import { CHAPTER_1 } from './chapter1.data';
// import { CHAPTER_2 } from './chapter2.data';  ← add as you go

export const CURRICULUM: Chapter[] = [
  CHAPTER_1,
  // CHAPTER_2, ...
];
```

---

## Phase 7 — Global Styles (styles.scss)

```scss
// src/styles.scss
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', system-ui, sans-serif; }

.sidebar {
  width: 280px;
  height: 100vh;
  overflow-y: auto;
  background: #1a1a2e;
  color: #fff;
  padding: 1rem;

  .logo { font-size: 1.25rem; font-weight: 700; padding: 1rem 0; }

  .chapter-header {
    width: 100%;
    background: none;
    border: none;
    color: #a0aec0;
    font-weight: 600;
    padding: 0.5rem 0;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    &:hover { color: #fff; }
  }

  .section-link {
    display: flex;
    justify-content: space-between;
    padding: 0.4rem 0.75rem;
    color: #cbd5e0;
    text-decoration: none;
    border-radius: 4px;
    font-size: 0.875rem;
    &:hover, &.active { background: #2d3748; color: #fff; }
  }

  .badge {
    background: #48bb78;
    color: #fff;
    border-radius: 10px;
    padding: 1px 8px;
    font-size: 0.75rem;
  }
}

.question-card {
  background: #fff;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);

  .question-number { color: #718096; font-size: 0.875rem; margin-bottom: 0.5rem; }
  .question-text { font-size: 1rem; font-weight: 500; margin-bottom: 1rem; }

  .options label {
    display: block;
    padding: 0.6rem 1rem;
    border: 2px solid #e2e8f0;
    border-radius: 6px;
    margin-bottom: 0.5rem;
    cursor: pointer;
    &.correct { border-color: #48bb78; background: #f0fff4; }
    &.wrong   { border-color: #fc8181; background: #fff5f5; }
  }

  textarea {
    width: 100%;
    border: 2px solid #e2e8f0;
    border-radius: 6px;
    padding: 0.75rem;
    font-size: 0.9rem;
    resize: vertical;
  }

  button {
    margin-top: 1rem;
    padding: 0.6rem 1.5rem;
    background: #4299e1;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  }
}

.feedback {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 6px;
  border-left: 4px solid;
  &.correct  { background: #f0fff4; border-color: #48bb78; }
  &.incorrect { background: #fff5f5; border-color: #fc8181; }
  .explanation { background: #fffbeb; padding: 0.75rem; margin-top: 0.5rem; border-radius: 4px; }
}

.progress-bar {
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin: 0.5rem 0;
  .fill { height: 100%; background: #4299e1; transition: width 0.3s ease; }
}
```

---

## Phase 8 — Testing

### Step 8.1 — Run the App

```bash
ng serve
# Opens at http://localhost:4200
```

### Step 8.2 — Unit Test the Service

```typescript
// src/app/services/progress.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { ProgressService } from './progress.service';

describe('ProgressService', () => {
  let service: ProgressService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgressService);
  });

  it('should save and retrieve a score', () => {
    service.saveScore('ch1-s1', 8, 10);
    const result = service.getScore('ch1-s1');
    expect(result?.percent).toBe(80);
    expect(service.isCompleted('ch1-s1')).toBeTrue();
  });
});
```

Run tests:
```bash
ng test
```

### Step 8.3 — E2E Student Flow Checklist
- [ ] Navigate to Section 1.1 → lesson content displays
- [ ] Click "Take Section Quiz" → quiz loads
- [ ] Submit a wrong answer → see ❌, correct answer, and explanation
- [ ] Submit a correct answer → see ✅
- [ ] Complete all questions → "See Results" button appears
- [ ] View score → navigate back to dashboard
- [ ] Dashboard shows correct completion % and average score
- [ ] Refresh browser → progress still shows (localStorage persisted)

---

## Summary: Build Order

| # | Step | Command / Action |
|---|------|-----------------|
| 1 | Install Angular CLI | `npm install -g @angular/cli` |
| 2 | Create project | `ng new geometry-app --routing --style=scss --standalone` |
| 3 | Define models | Create `curriculum.model.ts` |
| 4 | Create ProgressService | With signals + localStorage |
| 5 | Create CurriculumService | Provides chapter data |
| 6 | Populate Chapter 1 data | `chapter1.data.ts` |
| 7 | Build QuestionCard | With feedback + explanation |
| 8 | Build LessonView | Key terms, theorems, examples |
| 9 | Build QuizView | Question loop + score summary |
| 10 | Build Sidebar | Router links + progress badges |
| 11 | Build Dashboard | Chapter progress overview |
| 12 | Wire routes | `app.routes.ts` |
| 13 | Run & test Ch 1 | `ng serve` |
| 14 | Add remaining chapters | Use Claude to generate content |
| 15 | Add Unit Tests per chapter | Sample from section quizzes |
| 16 | Polish styles | `styles.scss` |
| 17 | Run unit tests | `ng test` |

---

## Key Angular 19 Features Used

| Feature | Where Used |
|---------|-----------|
| **Standalone components** | All components — no NgModule |
| **Signals** (`signal`, `computed`) | ProgressService, component state |
| **New control flow** (`@if`, `@for`) | All templates |
| **Lazy-loaded routes** | `loadComponent` in `app.routes.ts` |
| **inject()** | Services injected without constructor |
| **provideRouter** | Functional router setup in `main.ts` |
