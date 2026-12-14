package com.foodsave.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.foodsave.entity.Notification;
import com.foodsave.repository.NotificationRepository;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:4200")
public class NotificationController {

    private final NotificationRepository notificationRepository;

    public NotificationController(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    // Get notifications for a particular NGO
    @GetMapping("/ngo/{ngoId}")
    public ResponseEntity<List<Notification>> getNGONotifications(
            @PathVariable Long ngoId) {

        return ResponseEntity.ok(
            notificationRepository.findByNgoIdOrderByCreatedAtDesc(ngoId)
        );
    }

    // Get unread notification count
    @GetMapping("/ngo/{ngoId}/unread-count")
    public ResponseEntity<Long> getUnreadCount(
            @PathVariable Long ngoId) {

        return ResponseEntity.ok(
            notificationRepository.countByNgoIdAndReadFalse(ngoId)
        );
    }
}