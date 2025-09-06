// src/app/services/news.ts

import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, query, orderBy, doc, docData, where } from '@angular/fire/firestore';
import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { Observable } from 'rxjs';

export interface News {
  id?: string;
  title: string;
  content: string;
  imageUrl: string;
  category: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private firestore: Firestore = inject(Firestore);
  private storage: Storage = inject(Storage);

  constructor() {}

  async createNews(title: string, content: string, imageFile: File, category: string): Promise<void> {
    try {
      const storageRef = ref(this.storage, `news-images/${imageFile.name}`);
      const uploadTask = await uploadBytes(storageRef, imageFile);
      const imageUrl = await getDownloadURL(uploadTask.ref);

      const newsCollection = collection(this.firestore, 'noticias');
      await addDoc(newsCollection, {
        title,
        content,
        imageUrl,
        category,
        createdAt: new Date()
      });

      console.log('Noticia creada exitosamente.');

    } catch (error) {
      console.error('Error al crear la noticia:', error);
      throw error;
    }
  }

  getNewsById(id: string): Observable<News> {
    const newsDocRef = doc(this.firestore, `noticias/${id}`);
    return docData(newsDocRef, { idField: 'id' }) as Observable<News>;
  }

  getNews(): Observable<News[]> {
    const newsCollectionRef = collection(this.firestore, 'noticias');
    const newsQuery = query(newsCollectionRef, orderBy('createdAt', 'desc'));
    
    return collectionData(newsQuery, { idField: 'id' }) as Observable<News[]>;
  }

  // ¡Agrega este método para filtrar por categoría!
  getNewsByCategory(category: string): Observable<News[]> {
    const newsCollectionRef = collection(this.firestore, 'noticias');
    const newsQuery = query(
      newsCollectionRef,
      where('category', '==', category),
      orderBy('createdAt', 'desc')
    );
    return collectionData(newsQuery, { idField: 'id' }) as Observable<News[]>;
  }
}