import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AuthService } from './services/auth.service';
import { NewsService } from './services/news';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
})
export class AppComponent {
  private authService: AuthService = inject(AuthService);
  private newsService: NewsService = inject(NewsService);
  private router: Router = inject(Router);

  public categories$: Observable<string[]>;

  constructor() {
    this.categories$ = this.newsService.getNews().pipe(
      map(news => {
        const categories = new Set<string>();
        news.forEach(item => {
          if (item.category) {
            categories.add(item.category);
          }
        });
        return Array.from(categories);
      })
    );
  }

  async logout() {
    await this.authService.logoutUser();
    this.router.navigate(['/login']);
  }

  navigateToAdmin() {
    this.router.navigate(['/admin']);
  }
}