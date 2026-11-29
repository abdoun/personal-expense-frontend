import { ChangeDetectionStrategy, Component, OnInit, Input } from '@angular/core';

import { User } from '../User';

declare var $: any;
@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnInit {

  @Input() user: User;

  constructor() { }
  setLoading():void {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
  }
  ngOnInit(): void {
    this.setLoading();
  }

}
