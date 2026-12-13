import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { UserDetailComponent } from './user-detail.component';
import { TranslatePipe } from '../i18n/translate.pipe';

describe('UserDetailComponent', () => {
  let component: UserDetailComponent;
  let fixture: ComponentFixture<UserDetailComponent>;

  beforeEach(async () => {
    (globalThis as any).$ = () => ({ html: () => undefined });

    await TestBed.configureTestingModule({
      imports: [CommonModule, TranslatePipe],
      declarations: [UserDetailComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
