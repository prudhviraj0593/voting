package com.voting.service;

import com.voting.entity.User;
import com.voting.repository.UserRepository;
import org.mindrot.jbcrypt.BCrypt;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists!");
        }
        
        // Prevent manual registration of ADMINs
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {
            throw new RuntimeException("Admin registration is not allowed. Only one admin exists.");
        }
        
        // Hash password using BCrypt
        String hashedPassword = BCrypt.hashpw(user.getPassword(), BCrypt.gensalt());
        user.setPassword(hashedPassword);
        
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("VOTER"); // default role
        }
        return userRepository.save(user);
    }

    public User loginUser(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isPresent() && BCrypt.checkpw(password, user.get().getPassword())) {
            return user.get();
        }
        throw new RuntimeException("Invalid credentials. Please check your email and password.");
    }
}
