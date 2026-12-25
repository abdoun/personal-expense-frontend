import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { IconComponent } from './icon.component';

describe('IconComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [IconComponent] }).compileComponents();
  });

  it('references the separate SVG file for each icon name', () => {
    for (const name of ['logo', 'pencil', 'person', 'receipt', 'plus', 'upload', 'download', 'trash'] as const) {
      const fixture = TestBed.createComponent(IconComponent);
      fixture.componentInstance.name = name;
      fixture.detectChanges();
      const icon = (fixture.nativeElement as HTMLElement).querySelector('.app-icon') as HTMLElement;
      expect(icon).toBeTruthy();
      expect(icon.style.maskImage).toContain(`assets/icons/${name}.svg`);
    }
  });
});
