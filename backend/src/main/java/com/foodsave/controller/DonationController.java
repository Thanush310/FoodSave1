package com.foodsave.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.foodsave.entity.Donation;
import com.foodsave.service.DonationService;

@RestController
@RequestMapping("/api/donations")
@CrossOrigin(origins = "http://localhost:4200")
public class DonationController {

    private final DonationService donationService;

    public DonationController(DonationService donationService) {
        this.donationService = donationService;
    }

    // Submit a new donation
    @PostMapping
    public ResponseEntity<Donation> createDonation(
            @RequestBody Donation donation) {

        Donation savedDonation = donationService.saveDonation(donation);

        return new ResponseEntity<>(
                savedDonation, HttpStatus.CREATED);
    }

    // Get all donations
    @GetMapping
    public ResponseEntity<List<Donation>> getAllDonations() {

        return ResponseEntity.ok(
                donationService.getAllDonations());
    }

    // Get available and non-expired donations
    @GetMapping("/available")
    public ResponseEntity<List<Donation>> getAvailableDonations() {

        return ResponseEntity.ok(
                donationService.getAvailableDonations());
    }

    // Get donations by donor ID
    @GetMapping("/donor/{donorId}")
    public ResponseEntity<List<Donation>> getDonationsByDonor(
            @PathVariable Long donorId) {

        return ResponseEntity.ok(
                donationService.getDonationsByDonor(donorId));
    }

    // Accept a donation
    @PutMapping("/{donationId}/accept/{ngoId}")
    public ResponseEntity<?> acceptDonation(
            @PathVariable Long donationId,
            @PathVariable Long ngoId) {

        try {

            Donation acceptedDonation =
                    donationService.acceptDonation(donationId, ngoId);

            return ResponseEntity.ok(acceptedDonation);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        }
    }

    // Get donations accepted by an NGO
    @GetMapping("/ngo/{ngoId}")
    public ResponseEntity<List<Donation>> getDonationsByNgo(
            @PathVariable Long ngoId) {

        return ResponseEntity.ok(
                donationService.getDonationsByNgo(ngoId));
    }
}