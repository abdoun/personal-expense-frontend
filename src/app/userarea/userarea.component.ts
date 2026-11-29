import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../User';
import { UsersService } from '../users.service';
import { AuthService } from '../auth.service';

// This lets me use jquery
declare var $: any;

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-userarea',
  templateUrl: './userarea.component.html',
  styleUrls: ['./userarea.component.css']
})
export class UserareaComponent implements OnInit {
  userId : number;
  user : User;
  username = new FormControl('');
  password = new FormControl('');
  loginform = new FormGroup({
    username: this.username,
    password: this.password
  });
  signupUsername = new FormControl('');
  signupPassword = new FormControl('');
  signupEmail = new FormControl('');
  signupNotes = new FormControl('');
  signupForm = new FormGroup({
    username: this.signupUsername,
    password: this.signupPassword,
    email: this.signupEmail,
    notes: this.signupNotes
  });
  showSignup = false;
  msg: string = '';

  constructor(private usersService: UsersService,
    private auth: AuthService,
    private router: Router) { }

  private signIn(username: string, password: string, failureMsg = 'sorry, username or password is not right!') {
    this.usersService.signIn(username, password).subscribe(
      data => {
        this.auth.storeToken(data.token);
        this.userId = this.auth.getUserId();
        this.usersService.showUser(this.userId).subscribe(user => this.user = user);
        this.showSignup = false;
        $('#loading').html('');
      },
      () => {
        this.msg = failureMsg;
        this.showSignup = false;
        $('#loading').html('');
      }
    );
  }

  onSubmit() {
    if (this.loginform.valid) {
      this.msg = '';
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      this.signIn(this.loginform.value.username, this.loginform.value.password);
    }
  }

  onSignUp() {
    if (this.signupForm.valid) {
      this.msg = '';
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      const value = this.signupForm.value;
      this.usersService.signUp(value.username, value.password, value.email, value.notes).subscribe(
        () => this.signIn(value.username, value.password, 'Account created. Please log in.'),
        (error: HttpErrorResponse) => {
          if (error.status === 409) {
            this.msg = 'Username or email is already registered.';
          } else if (error.status === 400) {
            this.msg = 'Username, password and email are required.';
          } else {
            this.msg = 'Could not create the account. Please try again.';
          }
          $('#loading').html('');
        }
      );
    }
  }

  toggleSignup() {
    this.showSignup = !this.showSignup;
    this.msg = '';
  }

  ngOnInit() {
    if (this.auth.getToken()) {
      if (this.router.url === '/signup') {
        this.router.navigate(['/userarea']);
        return;
      }
      this.userId = this.auth.getUserId();
      this.usersService.showUser(this.userId).subscribe(user => this.user = user);
    } else {
      if (this.router.url === '/signup') {
        this.showSignup = true;
      }
      $('#loading').html('');
    }
  }

  logout() {
    this.auth.clear();
    location.reload();
  }

}
