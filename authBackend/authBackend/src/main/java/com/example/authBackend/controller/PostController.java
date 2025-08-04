package com.example.authBackend.controller;

import com.example.authBackend.entity.Post;
import com.example.authBackend.service.PostService;
import com.example.authBackend.exception.CustomException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostService postService;
   
    @GetMapping("/allposts")
    public ResponseEntity<?> getAllPosts() {
        List<Post> posts = postService.getAllPosts();
        if (posts.isEmpty()) {
            throw new CustomException("NO_POSTS_FOUND", "No posts available");
        }
        return ResponseEntity.ok(posts);
    }

    
    @GetMapping("/myposts/{userId}")
    public ResponseEntity<?> getMyPosts(@PathVariable String userId) {
        List<Post> posts = postService.getMyPosts(userId);
        if (posts.isEmpty()) {
            throw new CustomException("NO_POSTS_FOUND", "No posts found for user");
        }
        return ResponseEntity.ok(posts);
    }

    
    @PostMapping("/create/{userId}")
    public ResponseEntity<?> createPost(@PathVariable String userId, @RequestBody Post postData) {
        if (postData.getContent() == null || postData.getContent().isEmpty()) {
            throw new CustomException("INVALID_INPUT", "Title and content are required");
        }

        Post createdPost = postService.createPost(userId, postData);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdPost);
    }

   
    @PutMapping("/update/{userId}/{postId}")
    public ResponseEntity<?> updateMyPost(@PathVariable String userId,
                                          @PathVariable String postId,
                                          @RequestBody Post postData) {
        if (postData.getContent() == null || postData.getContent().isEmpty()) {
            throw new CustomException("INVALID_INPUT", "content is required for update");
        }

        Post updatedPost = postService.updatePost(userId, postId, postData);
        return ResponseEntity.ok(updatedPost);
    }

    
    @DeleteMapping("/delete/{userId}/{postId}")
    public ResponseEntity<?> deleteMyPost(@PathVariable String userId,
                                          @PathVariable String postId) {
        postService.deletePost(userId, postId);
        
        return ResponseEntity.noContent().build();
    }
}
 