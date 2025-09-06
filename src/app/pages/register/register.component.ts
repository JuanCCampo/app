import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class RegisterComponent {
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  public email!: string;
  public password!: string;
  public confirmPassword!: string;

  constructor() {}

  async register() {
    if (this.password !== this.confirmPassword) {
      console.error('Las contraseñas no coinciden.');
      return;
    }

    try {
      await this.authService.registerUser(this.email, this.password);
      console.log('¡Usuario registrado exitosamente!');
      this.router.navigate(['/news-list']); // Redirigir después del registro
    } catch (error: any) {
      console.error('Error al registrar usuario:', error.message);
      // Aquí podrías mostrar un mensaje de error al usuario
    }
  }
}