import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../User';
import { UsersService } from '../users.service';
import { AuthService } from '../auth.service';
import { I18nService } from '../i18n/i18n.service';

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
  success = false;
  passwordForm = new FormGroup({
    current_password: new FormControl(''),
    new_password: new FormControl(''),
    confirm_new_password: new FormControl('')
  });
  deleteForm = new FormGroup({
    password: new FormControl('')
  });
  accountMsg: string = '';
  accountSuccess = false;
  captchaId = '';
  captchaImage = '';
  captchaAnswer = new FormControl('', Validators.required);

  constructor(private usersService: UsersService,
    private auth: AuthService,
    private router: Router,
    public i18n: I18nService) { }

  loadCaptcha(): void {
    this.captchaAnswer.setValue('');
    this.usersService.getCaptcha().subscribe({
      next: (c) => { this.captchaId = c.id; this.captchaImage = c.image; },
      error: () => { this.captchaId = ''; this.captchaImage = ''; }
    });
  }

  private signIn(username: string, password: string, failureMsg?: string) {
    this.usersService.signIn(username, password, this.captchaId, this.captchaAnswer.value || '').subscribe(
      data => {
        this.auth.storeToken(data.token);
        this.userId = this.auth.getUserId();
        this.usersService.showUser(this.userId).subscribe(user => this.user = user);
        this.showSignup = false;
        $('#loading').html('');
      },
      (error: HttpErrorResponse) => {
        if (error.status === 422) {
          this.msg = this.i18n.t('Security check failed. Please try again.');
        } else {
          this.msg = this.i18n.t(failureMsg || 'sorry, username or password is not right!');
        }
        this.success = false;
        this.showSignup = false;
        this.loadCaptcha();
        $('#loading').html('');
      }
    );
  }

  onSubmit() {
    if (this.loginform.valid) {
      this.msg = '';
      this.success = false;
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      this.signIn(this.loginform.value.username, this.loginform.value.password);
    }
  }

  onSignUp() {
    if (this.signupForm.valid) {
      this.msg = '';
      this.success = false;
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      const value = this.signupForm.value;
      this.usersService.signUp(value.username, value.password, value.email, value.notes, this.captchaId, this.captchaAnswer.value || '').subscribe(
        () => {
          this.showSignup = false;
          this.msg = this.i18n.t('Account created. Please log in.');
          this.success = true;
          this.loadCaptcha();
          $('#loading').html('');
        },
        (error: HttpErrorResponse) => {
          if (error.status === 422) {
            this.msg = this.i18n.t('Security check failed. Please try again.');
          } else if (error.status === 409) {
            this.msg = this.i18n.t('Username or email is already registered.');
          } else if (error.status === 400) {
            this.msg = this.i18n.t('Username, password and email are required.');
          } else {
            this.msg = this.i18n.t('Could not create the account. Please try again.');
          }
          this.loadCaptcha();
          $('#loading').html('');
        }
      );
    }
  }

  onChangePassword() {
    if (this.passwordForm.valid) {
      this.accountMsg = '';
      this.accountSuccess = false;
      const value = this.passwordForm.value;
      if (value.new_password !== value.confirm_new_password) {
        this.accountMsg = this.i18n.t('New passwords do not match.');
        return;
      }
      this.usersService.changePassword(value.current_password, value.new_password).subscribe(
        () => {
          this.accountMsg = this.i18n.t('Password updated.');
          this.accountSuccess = true;
          this.passwordForm.reset({ current_password: '', new_password: '', confirm_new_password: '' });
        },
        (error: HttpErrorResponse) => {
          this.accountMsg = this.i18n.t(error.status === 400 ? 'Current and new password are required.'
            : error.status === 403 ? 'Current password is not correct.'
            : 'Could not update the password. Please try again.');
          this.accountSuccess = false;
        }
      );
    }
  }

  confirmDelete(): void {
    this.doDeleteAccount();
  }

  onDeleteAccount() {
    if (this.deleteForm.valid) {
      this.doDeleteAccount();
    }
  }

  doDeleteAccount() {
    if (this.deleteForm.valid) {
      this.accountMsg = '';
      this.accountSuccess = false;
      this.usersService.deleteAccount(this.auth.getUserId(), this.deleteForm.value.password).subscribe(
        () => {
          this.auth.clear();
          this.user = null;
          this.msg = this.i18n.t('Account deleted.');
          this.success = true;
          this.deleteForm.reset({ password: '' });
        },
        (error: HttpErrorResponse) => {
          this.accountMsg = this.i18n.t(error.status === 400 ? 'Password is required.'
            : error.status === 403 ? 'Password is not correct, or you can only delete your own account.'
            : 'Could not delete the account. Please try again.');
          this.accountSuccess = false;
        }
      );
    }
  }

  toggleSignup() {
    this.showSignup = !this.showSignup;
    this.msg = '';
    this.success = false;
    this.loadCaptcha();
  }

  ngOnInit() {
    this.loadCaptcha();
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
