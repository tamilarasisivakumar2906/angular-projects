import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PostService } from '../../services/post.service';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './createpost.component.html',
  styleUrls: ['./createpost.component.css']
})
export class CreatePostComponent {
  postForm: FormGroup;
  maxChars = 280;

  constructor(
    private fb: FormBuilder,
    private postService: PostService,
    private authService: AuthService,  
    private router: Router
  ) {
    this.postForm = this.fb.group({
      content: ['', [Validators.required, Validators.maxLength(this.maxChars)]]
    });
  }

  get remainingChars(): number {
    return this.maxChars - (this.postForm.get('content')?.value?.length || 0);
  } 

  onCancel() {
    this.postForm.reset();
  }

  onSubmit() {
    console.log('Submit button clicked');
    if (this.postForm.valid) {
      const postContent = this.postForm.value.content;
      const username = this.authService.getUsername() || 'Anonymous'; 

      this.postService.createPost(postContent).subscribe({
        next: () => {
          console.log('Post created successfully');
          this.postForm.reset();
          this.router.navigate(['/protected/myposts']);
        },
        error: (err) => {
          console.error('Error creating post:', err);
        }
      });
    }
  }  
}
