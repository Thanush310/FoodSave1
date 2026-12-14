package com.foodsave.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.foodsave.entity.Donation;
import com.foodsave.repository.DonationRepository;

@Service
public class DonationService {

    private final DonationRepository donationRepository;

    public DonationService(DonationRepository donationRepository) {
        this.donationRepository = donationRepository;
    }

    // Save a new donation
    public Donation saveDonation(Donation donation) {
        donation.setStatus("AVAILABLE");
        return donationRepository.save(donation);
    }

    // Get all donations
    @Transactional
    public List<Donation> getAllDonations() {
        expireDonations();
        return donationRepository.findAll();
    }

    // Get available donations for NGOs
    @Transactional
    public List<Donation> getAvailableDonations() {
        expireDonations();

        return donationRepository.findByStatusAndExpiryDateAfter(
                "AVAILABLE",
                LocalDateTime.now()
        );
    }

    // Get donations submitted by donor
    public List<Donation> getDonationsByDonor(Long donorId) {
        return donationRepository.findByDonorId(donorId);
    }

    // Get donations accepted by NGO
    public List<Donation> getDonationsByNgo(Long ngoId) {
        return donationRepository.findByNgoId(ngoId);
    }

    // Accept a donation
    @Transactional
    public Donation acceptDonation(Long donationId, Long ngoId) {

        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() ->
                        new RuntimeException("Donation not found!")
                );

        if (!"AVAILABLE".equals(donation.getStatus())) {
            throw new RuntimeException(
                    "This donation is no longer available!"
            );
        }

        // Check expiry date
        if (donation.getExpiryDate() == null ||
                !donation.getExpiryDate().isAfter(LocalDateTime.now())) {

            donation.setStatus("EXPIRED");
            return donationRepository.save(donation);
        }

        // Accept donation
        donation.setStatus("ACCEPTED");
        donation.setNgoId(ngoId);

        return donationRepository.save(donation);
    }

    // Update expired donations
    @Transactional
    public void expireDonations() {

        List<Donation> donations = donationRepository.findAll();

        LocalDateTime currentTime = LocalDateTime.now();

        for (Donation donation : donations) {

            if ("AVAILABLE".equals(donation.getStatus())
                    && donation.getExpiryDate() != null
                    && !donation.getExpiryDate().isAfter(currentTime)) {

                donation.setStatus("EXPIRED");
                donationRepository.save(donation);
            }
        }
    }
}