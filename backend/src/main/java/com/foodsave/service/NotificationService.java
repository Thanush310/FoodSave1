package com.foodsave.service;

import com.foodsave.entity.Notification;
import com.foodsave.entity.Donation;
import com.foodsave.entity.User;
import com.foodsave.repository.NotificationRepository;
import com.foodsave.repository.UserRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {

        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    public void notifyAllNGOs(Donation donation) {

        List<User> users = userRepository.findAll();

        for (User user : users) {

            if ("NGO".equalsIgnoreCase(user.getRole())) {

                Notification notification = new Notification();

                notification.setNgoId(user.getId());
                notification.setDonationId(donation.getId());

                notification.setMessage(
                    "New food donation available: "
                    + donation.getFoodName()
                );

                notificationRepository.save(notification);
            }
        }
    }
}