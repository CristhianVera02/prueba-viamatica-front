import { Component } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService) {}

  login() {
    const ok = this.authService.login(this.username, this.password);
    if (!ok) {
      this.error = 'Usuario o contraseña incorrectos';
    }
  }
}
