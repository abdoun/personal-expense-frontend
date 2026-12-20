import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthService } from './auth.service';
import { I18nService } from './i18n/i18n.service';
import { ConsentService } from './consent.service';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Personal Expense';

  constructor(private auth: AuthService, public i18n: I18nService, public consent: ConsentService) { }

  isLoggedIn(): boolean {
    return !!this.auth.getToken();
  }

  closeNav(): void {
    const el = document.getElementById('navbarResponsive');
    if (!el || !el.classList.contains('show')) return;
    const bs = (window as any).bootstrap;
    if (bs?.Collapse) {
      const instance = bs.Collapse.getInstance(el) || new bs.Collapse(el, { toggle: false });
      instance.hide();
    } else {
      el.classList.remove('show');
    }
  }
}
