import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model'; // 
import { FormBuilder, FormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-mypost',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './mypost.component.html',
  styleUrls: ['./mypost.component.css']
})
export class MyPostComponent implements OnInit {
  posts: Post[] = [];
  editingPostId: string | null = null;
  updatedContent: string = '';
  maxChars = 280;
  postForm: any;

  constructor(
    private fb: FormBuilder,
    private postService: PostService  ) {
    this.postForm = this.fb.group({
      content: ['', [Validators.required, Validators.maxLength(this.maxChars)]]
    });
  }

  ngOnInit(): void {
    this.loadMyPosts();
  }

  loadMyPosts(): void {
    this.postService.getMyPosts().subscribe((data: Post[]) => {
      console.log(data);
      this.posts = data.sort((a: Post, b: Post) =>
        new Date(b.time).getTime() - new Date(a.time).getTime()
      );
    });
  }

  onEdit(post: Post): void {
    this.editingPostId = post.id;
    this.updatedContent = post.content;
  }

  onCancelEdit(): void {
    this.editingPostId = null;
    this.updatedContent = '';
  }

  onSaveEdit(post: Post): void {
    this.postService.updatePost(post.id, this.updatedContent).subscribe(() => {
      post.content = this.updatedContent;
      this.editingPostId = null;
      this.updatedContent = '';
    });
  }

  onDelete(post: Post): void {
    if (confirm('Are you sure you want to delete this post?')) {
      this.postService.deletePost(post.id).subscribe(() => {
        this.posts = this.posts.filter(p => p.id !== post.id);
      });
    }
  }
}
