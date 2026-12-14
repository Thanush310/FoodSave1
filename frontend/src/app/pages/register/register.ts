import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';
  phoneNumber = '';
  role = '';

  message = '';
  errorMessage = '';
  isLoading = false;

  private apiUrl = 'http://localhost:8080/api/auth/register';

  constructor(private http: HttpClient) {}

  registerUser(): void {
    this.message = '';
    this.errorMessage = '';

    // Check password confirmation
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match!';
      return;
    }

    // Check required fields
    if (
      !this.fullName ||
      !this.email ||
      !this.password ||
      !this.phoneNumber ||
      !this.role
    ) {
      this.errorMessage = 'Please fill all the required fields.';
      return;
    }

    this.isLoading = true;

    const userData = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      phoneNumber: this.phoneNumber,
      role: this.role,
    };

    this.http
      .post<any>(this.apiUrl, userData)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (response) => {
          console.log('SUCCESS CALLBACK:', response);

          this.message =
            response?.message || 'Registration successful!';
          this.errorMessage = '';
          this.isLoading = false;

          this.fullName = '';
          this.email = '';
          this.password = '';
          this.confirmPassword = '';
          this.phoneNumber = '';
          this.role = '';
        },
        error: (error) => {
          console.error('ERROR CALLBACK:', error);

          this.errorMessage =
            error.error?.message ||
            'Registration failed. Please try again.';
          this.isLoading = false;
        },
      });
  }
}