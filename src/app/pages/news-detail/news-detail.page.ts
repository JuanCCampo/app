// src/app/pages/news-detail/news-detail.page.ts

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { NewsService, News } from 'src/app/services/news';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.page.html',
  styleUrls: ['./news-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class NewsDetailPage implements OnInit {
  
  private newsService: NewsService = inject(NewsService);
  private route: ActivatedRoute = inject(ActivatedRoute);

  public newsItem$!: Observable<News>;

  constructor() { }

  ngOnInit() {
    const newsId = this.route.snapshot.paramMap.get('id');
    if (newsId) {
      this.newsItem$ = this.newsService.getNewsById(newsId);
    }
  }
}