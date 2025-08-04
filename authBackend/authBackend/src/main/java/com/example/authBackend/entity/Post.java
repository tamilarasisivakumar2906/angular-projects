package com.example.authBackend.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "posts")
public class Post {

    @Id
    private String id;

    private String userId;
    private String username;  
    private String time;     
    private String content;

    private int comments;     
    private int likes;        
    private int reshares;     
    private int saves;        
    
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    
    public int getComments() { return comments; }
    public void setComments(int comments) { this.comments = comments; }
    
    public int getLikes() { return likes; }
    public void setLikes(int likes) { this.likes = likes; }
    
    public int getReshares() { return reshares; }
    public void setReshares(int reshares) { this.reshares = reshares; }
    
    public int getSaves() { return saves; }
    public void setSaves(int saves) { this.saves = saves; }
	
}

