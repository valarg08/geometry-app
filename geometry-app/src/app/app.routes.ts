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
      import('./pages/unit-test/unit-test.component').then(m => m.UnitTestComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
