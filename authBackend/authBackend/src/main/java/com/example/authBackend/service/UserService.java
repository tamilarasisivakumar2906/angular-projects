package com.example.authBackend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.authBackend.repository.UserRepository;
import com.example.authBackend.dto.*;
import com.example.authBackend.entity.*;
import com.example.authBackend.exception.CustomException;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepo;

    public String signup(SignupRequest req) {
    	System.out.println("enter service layer");
        if (userRepo.findByEmail(req.getEmail()).isPresent()) {
            throw new CustomException("EMAIL_EXISTS", "Email already exists: " + req.getEmail());
        }

        if (userRepo.findByUsername(req.getUsername()).isPresent()) {
            throw new CustomException("USERNAME_EXISTS", "Username already exists: " + req.getUsername());
        }

        User user = new User();
        user.setEmail(req.getEmail());
        user.setUsername(req.getUsername());
        user.setPassword(req.getPassword()); 
       //user.setConfirmPassword(req.getConfirmPassword());
        user.setTelephone(req.getTelephone());

        userRepo.save(user);

        return "Signed up successfully";
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepo.findByEmail(email);
    }
}
