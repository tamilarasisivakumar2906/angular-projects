package com.example.authBackend.service;

import com.example.authBackend.entity.Post;
import com.example.authBackend.exception.CustomException;
import com.example.authBackend.repository.PostRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Service
public class PostServiceImpl implements PostService {

    @Autowired
    private PostRepository postRepository;

    @Override
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    @Override
    public List<Post> getMyPosts(String userId) {
        return postRepository.findByUserId(userId);
    }

    @Override
    public Post createPost(String userId, Post post) {
        post.setUserId(userId);

        if (post.getTime() == null || post.getTime().isEmpty()) {
            post.setTime(Instant.now().toString());
        }

        if (post.getUsername() == null || post.getUsername().isEmpty()) {
            post.setUsername("Anonymous");
        }

        post.setComments(0);
        post.setLikes(0);
        post.setReshares(0);
        post.setSaves(0);

        return postRepository.save(post);
    }

    @Override
    public Post updatePost(String userId, String postId, Post updatedPost) {
        Optional<Post> existingPostOpt = postRepository.findById(postId);
        if (!existingPostOpt.isPresent()) {
            throw new CustomException("POST_NOT_FOUND", "Post not found with ID: " + postId);
        }

        Post existingPost = existingPostOpt.get();
        if (!existingPost.getUserId().equals(userId)) {
            throw new CustomException("UNAUTHORIZED", "You are not authorized to update this post");
        }

        existingPost.setContent(updatedPost.getContent());

        return postRepository.save(existingPost);
    }

    @Override
    public void deletePost(String userId, String postId) {
        Optional<Post> existingPostOpt = postRepository.findById(postId);
        if (!existingPostOpt.isPresent()) {
            throw new CustomException("POST_NOT_FOUND", "Post not found with ID: " + postId);
        }

        Post existingPost = existingPostOpt.get();
        if (!existingPost.getUserId().equals(userId)) {
            throw new CustomException("UNAUTHORIZED", "You are not authorized to delete this post");
        }

        postRepository.delete(existingPost);
    }
}
