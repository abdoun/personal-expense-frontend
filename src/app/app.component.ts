import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Personal Expense';

  constructor(private auth: AuthService) { }

  isLoggedIn(): boolean {
    return !!this.auth.getToken();
  }
}
