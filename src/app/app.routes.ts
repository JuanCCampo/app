// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { NewsListComponent } from './pages/news-list/news-list.component';
import { AdminComponent } from './pages/admin/admin.component';
import { adminGuard } from './guards/admin-guard'; // <-- Se ha quitado el guion
import { NewsDetailPage } from './pages/news-detail/news-detail.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'news-list',
    component: NewsListComponent,
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard]
  },
  {
    path: 'news-detail',
    loadComponent: () => import('./pages/news-detail/news-detail.page').then( m => m.NewsDetailPage)
  },
  {
    path: 'news-list',
    component: NewsListComponent,
  },
  {
    path: 'news-detail/:id', // <-- ¡Nueva ruta con un parámetro de ID!
    component: NewsDetailPage,
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard]
  }
];
