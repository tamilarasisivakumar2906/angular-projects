import { Routes } from "@angular/router";
import { authGuard } from "./guards/auth.guard";
import { LoginComponent } from "./components/login/login.component";
import { SignupComponent } from "./components/signup/signup.component";
import { AllPostsComponent } from "./posts/allpost/allpost.component";
import { CreatePostComponent } from "./posts/createpost/createpost.component";
import { MyPostComponent } from "./posts/mypost/mypost.component";
import { loginPageGuard } from "./guards/login-page.guard";

export const routes: Routes = [
  { path: '', redirectTo: 'public/allpost', pathMatch: 'full' },
  {
    path: 'public',
    children: [
      { path: 'login', component: LoginComponent , canActivate: [loginPageGuard] },
      { path: 'signup', component: SignupComponent, canActivate: [loginPageGuard]  },
      { path: 'allpost', component: AllPostsComponent, canActivate: [loginPageGuard] }
    ],
  },
  {
    path: 'protected',
    canActivateChild: [authGuard],
    children: [
      { path: 'myposts', component: MyPostComponent },
      { path: 'allpost', component: AllPostsComponent },
      { path: 'createmypost', component: CreatePostComponent }
    ],
  },
  { path: '**', redirectTo: 'public/allpost' }
];
