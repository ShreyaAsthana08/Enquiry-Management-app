import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginobj: any = {
    email: '',
    pwd: ''
  };

  router = inject(Router);

  onLogin() {
    if (this.loginobj.email === 'super@gmail.com' && this.loginobj.pwd === '12345') {
      localStorage.setItem('enquiryUser', this.loginobj.email);
      alert('Login Successful');
      this.router.navigate(['/enquiry']);
    } else {
      alert('Invalid Credentials');
    }
  }
}