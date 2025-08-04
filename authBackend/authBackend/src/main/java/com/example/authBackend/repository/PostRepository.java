package com.example.authBackend.repository;


import com.example.authBackend.entity.Post;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PostRepository extends MongoRepository<Post, String> {
	List<Post> findByUserId(String userId);
}
