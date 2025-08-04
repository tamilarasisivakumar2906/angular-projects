import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';
import { catchError, Observable, throwError } from 'rxjs';
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private http: HttpClient,  private router:Router) {}

  getAllPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${environment.apiUrl}/protected/allposts`).pipe(
      catchError(err => {
        console.error('HTTP error:', err);
        return throwError(() => err);
      })
    );
  }

  getMyPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${environment.apiUrl}/protected/myposts`).pipe(
      catchError(err => {
        console.error('HTTP Error :', err);
        return throwError(() => err);
      })
    );
  }
  
  createPost(postcontent: string): Observable<any> {
    const body = { content : postcontent };
    console.log(body);
    return this.http.post(`${environment.apiUrl}/protected/createmypost`, body);
  }

  updatePost(postId: string, content: string): Observable<any> {
    const body = { content };
    return this.http.put(`${environment.apiUrl}/protected/updatemypost/${postId}`, body);
  }
  
  deletePost(postId: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/protected/deletemypost/${postId}`);
  }

 }
