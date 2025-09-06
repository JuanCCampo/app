// src/app/pages/admin/admin.component.ts

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { NewsService } from 'src/app/services/news';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminComponent implements OnInit {

  private newsService: NewsService = inject(NewsService);
  private loadingCtrl: LoadingController = inject(LoadingController);
  private toastCtrl: ToastController = inject(ToastController);

  public newsTitle: string = '';
  public newsContent: string = '';
  public selectedFile: File | null = null;
  public newsCategory: string = '';

  constructor() {}

  ngOnInit() {}

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    } else {
      this.selectedFile = null;
    }
  }

  async saveNews() {
    if (!this.newsTitle) {
      this.showToast('Por favor, ingresa el título de la noticia.', 'danger');
      return;
    }
    if (!this.newsContent) {
      this.showToast('Por favor, ingresa el contenido de la noticia.', 'danger');
      return;
    }
    if (!this.selectedFile) {
      this.showToast('Por favor, selecciona una foto.', 'danger');
      return;
    }
    if (!this.newsCategory) {
      this.showToast('Por favor, selecciona una categoría.', 'danger');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Publicando noticia...',
    });
    await loading.present();

    try {
      await this.newsService.createNews(this.newsTitle, this.newsContent, this.selectedFile, this.newsCategory);
      this.showToast('Noticia publicada con éxito', 'success');
      this.resetForm();
    } catch (error) {
      this.showToast('Error al publicar la noticia. Revisa la consola para más detalles.', 'danger');
    } finally {
      await loading.dismiss();
    }
  }
  
  private resetForm() {
    this.newsTitle = '';
    this.newsContent = '';
    this.newsCategory = '';
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
    this.selectedFile = null;
  }

  async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 3000,
      position: 'bottom',
      color: color
    });
    toast.present();
  }
}