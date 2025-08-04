import { Component, Directive, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-all-posts',
  imports: [CommonModule, RouterModule],
  templateUrl: './allpost.component.html',
  styleUrls: ['./allpost.component.css']
})

export class AllPostsComponent implements OnInit {
  posts: any[] = [];
  loading = true;
  error = '';

  constructor(private postService:PostService) {}

  ngOnInit(): void {
    console.log("AllPostsComponent loaded");
    this.fetchPosts();
  }

  fetchPosts(): void {
    this.postService.getAllPosts().subscribe({
      next: (data: any) => {
        this.posts = data.sort((a: Post, b: Post) =>
          new Date(b.time).getTime() - new Date(a.time).getTime()
        );
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load posts';
        this.loading = false;
      }
    });
  }
}



