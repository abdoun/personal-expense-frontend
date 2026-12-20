import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ConsentService } from '../consent.service';
import { I18nService } from '../i18n/i18n.service';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-consent-banner',
  templateUrl: './consent.component.html',
  styleUrls: ['./consent.component.css']
})
export class ConsentBannerComponent {
  constructor(public readonly consent: ConsentService, private readonly i18n: I18nService) { }

  accept(): void {
    this.consent.accept();
    this.i18n.persist();
  }

  decline(): void {
    this.consent.decline();
    this.i18n.clear();
  }
}
