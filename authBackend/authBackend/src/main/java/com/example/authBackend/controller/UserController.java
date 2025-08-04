package com.example.authBackend.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;

import com.example.authBackend.entity.User;
import com.example.authBackend.exception.CustomException;
import com.example.authBackend.service.UserService;
import com.example.authBackend.dto.SignupRequest;
import com.example.authBackend.dto.LoginRequest;

@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired private UserService userService;
    
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest req) {
    	//System.out.println("entered into spring layer");
        return ResponseEntity.ok(userService.signup(req));
    }

    
    @GetMapping("/email/{email}")
    public ResponseEntity<?> getUserByEmail(@PathVariable String email) {
        Optional<User> userOpt = userService.getUserByEmail(email);
        if (userOpt.isPresent()) {
            return ResponseEntity.ok(userOpt.get());
        } else {
        	throw new CustomException("INVALID_CREDENTIALS", "Invalid email or password");
        }
    }

}
