// src/app/services/auth.service.ts

import { Injectable, inject } from '@angular/core';
import { Auth, authState, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, User, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { from, Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth: Auth = inject(Auth);
  private firestore: Firestore = inject(Firestore);

  public user$: Observable<User | null> = authState(this.auth);

  constructor() {}

  async registerUser(email: string, password: string): Promise<void> {
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    await this.saveUserRole(userCredential.user.uid, 'cliente');
  }

  async loginUser(email: string, password: string): Promise<string> {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    const user = userCredential.user;
    
    if (!user || !user.uid) {
      throw new Error('No se pudo obtener el usuario después de iniciar sesión.');
    }
    
    const userRoleDoc = await getDoc(doc(this.firestore, `usuarios/${user.uid}`));
    
    if (userRoleDoc.exists()) {
      const userRole = userRoleDoc.data()?.['role'];
      return userRole as string;
    }
    
    throw new Error('Documento del rol de usuario no encontrado en Firestore.');
  }

  async logoutUser(): Promise<void> {
    await signOut(this.auth);
  }

  private async saveUserRole(uid: string, role: 'admin' | 'cliente'): Promise<void> {
    const userDocRef = doc(this.firestore, `usuarios/${uid}`);
    await setDoc(userDocRef, { uid, role, createdAt: new Date() });
  }

  getUserRole(uid: string): Observable<string | undefined> {
    if (!uid) {
      return of(undefined);
    }
    const userDocRef = doc(this.firestore, `usuarios/${uid}`);
    return from(getDoc(userDocRef)).pipe(
      map(docSnap => {
        if (docSnap.exists()) {
          const userData = docSnap.data() as { role: string };
          return userData.role;
        }
        return undefined;
      })
    );
  }

  isAdmin(): Observable<boolean> {
    return this.user$.pipe(
      switchMap(user => {
        if (!user || !user.uid) {
          return of(false);
        }
        const userDocRef = doc(this.firestore, `usuarios/${user.uid}`);
        return from(getDoc(userDocRef)).pipe(
          map(docSnap => {
            return docSnap.exists() && docSnap.data()?.['role'] === 'admin';
          })
        );
      })
    );
  }
  
  /**
   * Verifica si hay un usuario autenticado actualmente.
   * Este método es crucial para la protección de rutas.
   */
  isLoggedIn(): boolean {
    // Retorna true si el objeto de usuario actual no es null
    return !!this.auth.currentUser;
  }
}