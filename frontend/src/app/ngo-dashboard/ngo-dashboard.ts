import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ngo-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ngo-dashboard.html',
  styleUrl: './ngo-dashboard.css'
})
export class NgoDashboard implements OnInit {

  ngoName = localStorage.getItem('fullName') || 'NGO';

  ngoId = localStorage.getItem('userId');

  // Notifications
  notifications: any[] = [];
  unreadCount = 0;

  // Donations
  donations: any[] = [];
  acceptedDonations: any[] = [];

  isLoading = false;
  isAccepting = false;

  errorMessage = '';
  successMessage = '';

  private donationApi = 'http://localhost:8080/api/donations';
  private notificationApi = 'http://localhost:8080/api/notifications';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadNotifications();
    this.loadAvailableDonations();
    this.loadAcceptedDonations();
  }

  // Load available donations
  loadAvailableDonations(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.http.get<any[]>(
      `${this.donationApi}/available`
    ).subscribe({

      next: (response) => {
        this.donations = response;
        this.isLoading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Unable to load available donations.';
        console.error(error);
        this.cdr.detectChanges();
      }

    });
  }

  // Accept donation
  acceptDonation(donationId: number): void {

    if (!this.ngoId) {
      this.errorMessage = 'Please login as an NGO.';
      return;
    }

    if (!confirm('Are you sure you want to accept this food donation?')) {
      return;
    }

    this.isAccepting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.http.put<any>(
      `${this.donationApi}/${donationId}/accept/${this.ngoId}`,
      {}
    ).subscribe({

      next: (response) => {

        if (response.status === 'EXPIRED') {
          this.errorMessage = 'Sorry! This donation has expired.';
        } else {
          this.successMessage = 'Food donation accepted successfully!';

          this.loadAcceptedDonations();
        }

        this.isAccepting = false;

        this.loadAvailableDonations();

        this.cdr.detectChanges();
      },

      error: (error) => {

        this.isAccepting = false;

        this.errorMessage =
          error.error || 'Unable to accept this donation.';

        this.loadAvailableDonations();

        this.cdr.detectChanges();

      }

    });
  }

  // Load donations accepted by this NGO
  loadAcceptedDonations(): void {

    if (!this.ngoId) {
      return;
    }

    this.http.get<any[]>(
      `${this.donationApi}/ngo/${this.ngoId}`
    ).subscribe({

      next: (response) => {
        this.acceptedDonations = response;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Unable to load accepted donations:', error);
      }

    });
  }

  // Load notifications
  loadNotifications(): void {

    if (!this.ngoId) {
      this.errorMessage = 'Please login to view notifications.';
      return;
    }

    this.http.get<any[]>(
      `${this.notificationApi}/ngo/${this.ngoId}`
    ).subscribe({

      next: (response) => {
        this.notifications = response;
        this.loadUnreadCount();
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Unable to load notifications:', error);
      }

    });
  }

  // Load unread notification count
  loadUnreadCount(): void {

    if (!this.ngoId) {
      return;
    }

    this.http.get<number>(
      `${this.notificationApi}/ngo/${this.ngoId}/unread-count`
    ).subscribe({

      next: (count) => {
        this.unreadCount = count;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error(error);
      }

    });
  }

  // Logout
  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}