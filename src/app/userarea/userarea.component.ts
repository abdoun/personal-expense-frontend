import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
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
  msg: string = '';

  constructor(private usersService: UsersService,
    private auth: AuthService) { }

  onSubmit() {
    if (this.loginform.valid) {
      this.msg = '';
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      this.usersService.signIn(this.loginform.value.username, this.loginform.value.password)
        .subscribe(
          data => {
            this.auth.storeToken(data.token);
            this.userId = this.auth.getUserId();
            this.usersService.showUser(this.userId).subscribe(user => this.user = user);
            $('#loading').html('');
          },
          () => {
            this.msg = 'sorry, username or password is not right!';
            $('#loading').html('');
          }
        );
    }
  }
  ngOnInit() {
    if (this.auth.getToken()) {
      this.userId = this.auth.getUserId();
      this.usersService.showUser(this.userId).subscribe(user => this.user = user);
    } else {
      $('#loading').html('');
    }
  }

  logout() {
    this.auth.clear();
    location.reload();
  }

}
