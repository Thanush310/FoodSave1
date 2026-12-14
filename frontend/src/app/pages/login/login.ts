import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  message = '';
  errorMessage = '';
  isLoading = false;

  private apiUrl = 'http://localhost:8080/api/auth/login';

  constructor(
  private http: HttpClient,
  private cdr: ChangeDetectorRef,
  private router: Router
) {}
  loginUser(): void {
    this.message = '';
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.isLoading = true;

    const loginData = {
      email: this.email,
      password: this.password,
    };

    this.http
      .post<any>(this.apiUrl, loginData)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (response) => {
  this.isLoading = false;

  // Save user details
  localStorage.setItem('userId', response.userId);
  localStorage.setItem('fullName', response.fullName);
  localStorage.setItem('email', response.email);
  localStorage.setItem('role', response.role);

  this.message = 'Login successful!';
  this.errorMessage = '';

  this.cdr.detectChanges();

  console.log('LOGIN SUCCESS:', response);

  // Redirect donor to dashboard
  // Redirect users based on their role
if (response.role === 'DONOR') {

  this.router.navigate(['/donor-dashboard']);

} else if (response.role === 'NGO') {

  this.router.navigate(['/ngo-dashboard']);

} else if (response.role === 'VOLUNTEER') {

  this.message = 'Volunteer dashboard is coming soon.';
  this.cdr.detectChanges();

}
},
      });
  }
}