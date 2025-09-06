import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { NewsService, News } from 'src/app/services/news';
import { Observable } from 'rxjs';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrls: ['./news-list.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    RouterModule
  ]
})
export class NewsListComponent implements OnInit {
  
  private newsService: NewsService = inject(NewsService);
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);
  private route: ActivatedRoute = inject(ActivatedRoute);

  public newsItems$: Observable<News[]>;
  public userEmail$: Observable<string | null>;

  constructor() {
    this.newsItems$ = this.route.queryParams.pipe(
      switchMap(params => {
        const category = params['category'];
        if (category) {
          return this.newsService.getNewsByCategory(category);
        } else {
          return this.newsService.getNews();
        }
      })
    );
    this.userEmail$ = this.authService.user$.pipe(
      map(user => user ? user.email : null)
    );
  }

  ngOnInit() {}
  
  async logout() {
    await this.authService.logoutUser();
    this.router.navigate(['/login']);
  }
}