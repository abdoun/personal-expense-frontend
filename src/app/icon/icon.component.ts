import { Component, HostBinding, Input } from '@angular/core';

export type IconName = 'logo' | 'pencil' | 'person' | 'receipt' | 'plus' | 'upload' | 'download' | 'trash';

/** Displays an SVG file from assets/icons as a mask, inheriting the surrounding text color. */
@Component({
  standalone: false,
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.css']
})
export class IconComponent {
  @Input() name: IconName = 'pencil';
  @Input() size?: number;

  @HostBinding('style.width.px') get hostWidth(): number | null {
    return this.size ?? null;
  }

  @HostBinding('style.height.px') get hostHeight(): number | null {
    return this.size ?? null;
  }

  get iconUrl(): string {
    return `url('assets/icons/${this.name}.svg')`;
  }
}
