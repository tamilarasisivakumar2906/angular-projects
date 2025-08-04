import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { PostService } from './services/post.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  authservice = inject(AuthService);
  postservice = inject(PostService);
  username: string | null = null;

  ngOnInit(): void{
    this.authservice.username$.subscribe(name => {
      this.username= name;
    });
  }
}
