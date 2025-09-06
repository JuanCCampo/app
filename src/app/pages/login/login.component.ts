import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class LoginComponent {
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  public email = '';
  public password = '';

  constructor() {}

  async login() {
    if (!this.email || !this.password) {
      console.error('Por favor, completa todos los campos.');
      return;
    }

    try {
      const userRole = await this.authService.loginUser(this.email, this.password);

      // Agrega este log para ver el valor exacto del rol
      console.log('Valor del rol:', userRole);
      
      if (userRole === 'admin') {
        this.router.navigate(['/admin']);
      } else if (userRole === 'cliente') {
        this.router.navigate(['/news-list']);
      } else {
        console.error('Rol de usuario desconocido. Redirigiendo a news-list.');
        this.router.navigate(['/news-list']);
      }
    } catch (error: any) {
      console.error('Error al iniciar sesión:', error.message);
      alert('Error de inicio de sesión: ' + error.message);
    }
  }
}