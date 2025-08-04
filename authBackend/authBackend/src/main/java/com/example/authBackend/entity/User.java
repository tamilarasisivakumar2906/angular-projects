package com.example.authBackend.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public class User {
    @Id
    private String id;
    private String username;
    private String email;
    private String password;
   // private String confirmPassword;
    private String telephone;
   
    public String getId() { return id; }
    public String getEmail() { return email; }
    public String getUsername() { return username; }
    public String getPassword() { return password; }
    public String getTelephone() { return telephone; }
   // public String getConfirmPassword() { return confirmPassword; }


    public void setId(String id) { this.id = id; }
    public void setEmail(String email) { this.email = email; }
    public void setUsername(String username) { this.username = username; }
    public void setPassword(String password) { this.password = password; }
    //public void setConfirmPassword(String confirmPassword) { this.confirmPassword = confirmPassword;} 
    public void setTelephone(String telephone) { this.telephone = telephone; }
}
