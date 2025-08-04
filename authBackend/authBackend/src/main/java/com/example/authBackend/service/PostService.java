package com.example.authBackend.service;

import com.example.authBackend.entity.Post;
import java.util.List;

public interface PostService {
    List<Post> getAllPosts();
    List<Post> getMyPosts(String userId);
    Post createPost(String userId, Post post);
    Post updatePost(String userId, String postId, Post post);
    void deletePost(String userId, String postId);
}
