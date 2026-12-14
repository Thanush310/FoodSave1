import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-find-food',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './find-food.html',
  styleUrl: './find-food.css'
})
export class FindFood implements OnInit, OnDestroy {

  donations: any[] = [];
  isLoading = false;
  errorMessage = '';

  private apiUrl = 'http://localhost:8080/api/donations/available';

  private refreshInterval: any;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadDonations();

    // Refresh every 30 seconds
    this.refreshInterval = setInterval(() => {
      this.loadDonations();
    }, 30000);
  }

  loadDonations(): void {

    this.http.get<any[]>(this.apiUrl).subscribe({

      next: (response) => {

        this.donations = response;

        this.isLoading = false;
        this.errorMessage = '';

        this.cdr.detectChanges();

        console.log('Available Donations:', response);
      },

      error: (error) => {

        this.isLoading = false;

        this.errorMessage =
          'Unable to load available food donations.';

        this.cdr.detectChanges();

        console.error('Find Food Error:', error);
      }

    });
  }

  ngOnDestroy(): void {

    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }
}