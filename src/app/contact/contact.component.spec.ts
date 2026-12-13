import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ContactComponent } from './contact.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('ContactComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslatePipe],
      declarations: [ContactComponent]
    }).compileComponents();
  });

  it('should render repository links and privacy notes', async () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('github.com/abdoun/personal-expense-frontend');
    expect(text).toContain('github.com/abdoun/personal-expense-backend');
    expect(text).toContain('info@abdullah-alaswad.link');
    expect(text).toContain('www.abdullah-alaswad.link');
    expect(text).toContain('Privacy notes');
    expect(text).toContain('Do not use real');
  });
});
