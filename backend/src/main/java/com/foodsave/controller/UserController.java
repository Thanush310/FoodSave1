package com.foodsave.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.foodsave.dto.LoginRequest;
import com.foodsave.dto.RegisterRequest;
import com.foodsave.entity.User;
import com.foodsave.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Register a new user
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        String role = request.getRole().trim().toUpperCase();

        if (!role.equals("DONOR") &&
            !role.equals("NGO") &&
            !role.equals("VOLUNTEER")) {

            return ResponseEntity.badRequest().body(
                Map.of("message", "Invalid role. Choose DONOR, NGO or VOLUNTEER.")
            );
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setRole(role);

        User savedUser = userService.registerUser(user);

        return ResponseEntity.status(HttpStatus.CREATED).body(
            Map.of(
                "message", "Registration successful!",
                "userId", savedUser.getId(),
                "email", savedUser.getEmail(),
                "role", savedUser.getRole()
            )
        );
    }

    // Login an existing user
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
            @RequestBody LoginRequest request) {

        try {
            User user = userService.loginUser(
                request.getEmail(),
                request.getPassword()
            );

            return ResponseEntity.ok(
                Map.of(
                    "message", "Login successful!",
                    "userId", user.getId(),
                    "fullName", user.getFullName(),
                    "email", user.getEmail(),
                    "role", user.getRole()
                )
            );

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of("message", "Invalid email or password!")
            );
        }
    }
}