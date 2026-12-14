import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-my-donations',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-donations.html',
  styleUrl: './my-donations.css'
})
export class MyDonations implements OnInit {

  donations: any[] = [];
  isLoading = false;
  errorMessage = '';

  private apiUrl = 'http://localhost:8080/api/donations';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDonations();
  }

  loadDonations(): void {

    const donorId = localStorage.getItem('userId');

    if (!donorId) {
      this.errorMessage = 'Please login to view your donations.';
      return;
    }

    this.isLoading = true;

    this.http.get<any[]>(
      `${this.apiUrl}/donor/${donorId}`
    ).subscribe({

      next: (response) => {
        this.donations = response;
        this.isLoading = false;
        this.cdr.detectChanges();

        console.log('My Donations:', response);
      },

      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Unable to load donations.';
        this.cdr.detectChanges();

        console.error('Donation loading error:', error);
      }

    });
  }
}