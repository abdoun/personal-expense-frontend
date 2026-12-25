import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { User } from '../User';
import { Category } from '../Category';
import { Router } from '@angular/router';
import { UsersService } from '../users.service';
import { CategoriesService } from '../categories.service';
import { AuthService } from '../auth.service';
import { I18nService } from '../i18n/i18n.service';
import { FormGroup, FormControl} from '@angular/forms';

//import { $ } from 'protractor';
// This lets me use jquery
declare var $: any;

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  
  user : User;
  categories : Category[];
  category: Category;
  editCategoryForm = new FormGroup({
    name: new FormControl(''),
    notes: new FormControl('')
  });
  msg: string = '';
  success = false;
  //loading : string = '<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>';

  constructor(private categoriesService: CategoriesService,
    private router: Router,
     private usersService: UsersService, 
     private auth: AuthService,
     public i18n: I18nService) { }

     getCategories(): void {
      // The backend caps list results at 100; request the maximum so the
      // category list and the edit form dropdown show every category.
      this.categoriesService.getCategories({ limit: 100 })
      .subscribe(result => this.categories = result.items);
    }

    getUser(id: number): void {
     $('#ModalLongTitle').html(this.i18n.t('User Detail'));
      this.usersService.showUser(id)
      .subscribe(user => this.user = user);
      
      
    }
    getExpensesByCategory(id: number): void {
      this.router.navigate(['/expenses/category/' + id]);
    }

    async deleteCategory(id: number) {
      $('.delete-button-' + id).html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
      this.categoriesService.deleteCategory(id).subscribe(result => this.msg = result);
      await this.delay(3000);
      $('.delete-button-' + id).html(this.i18n.t('Delete'));
      location.reload();
    }

    async editCategory(id:number) {
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');      this.msg = '';
      this.msg = '';
      this.editCategoryForm.setValue({name: '', notes: ''});      
      this.categoriesService.showCategory(id).subscribe(category => this.category = category);
      await this.delay(3000);
      $('#loading').html('');
      this.editCategoryForm.setValue({name: this.category.name, notes: this.category.notes});
    }

    addCategory() {
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');      this.msg = '';
      this.msg = '';
      this.category = null;
      this.editCategoryForm.setValue({name: '', notes: ''});
      $('#loading').html('');
    }

    async onSubmit() {
      this.msg = '';
      this.success = false;
      if (this.editCategoryForm.valid) {
        $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div>');
        let categoryId = 0;
        if(this.category !== null) {
          this.categoriesService.updateCategory(this.category.id,this.editCategoryForm.value.name,this.editCategoryForm.value.notes)
        .subscribe(data => categoryId = data);
        } else {
          console.log('here');
          this.categoriesService.addCategory(this.editCategoryForm.value.name,this.editCategoryForm.value.notes)
        .subscribe(data => categoryId = data);
        }        
        await this.delay(3000);
        $('#loading').html('');
        if(categoryId > 0) {
          this.msg = this.i18n.t('it is updated');
          this.success = true;
        } else {
          this.msg = this.i18n.t('sorry, the update was not successful!');
        }
      }
    }
    

  ngOnInit(): void {
    if(this.auth.getToken()) {
      this.usersService.showUser(this.auth.getUserId()).subscribe(user => this.user = user);
      this.getCategories();
    } else {
      this.router.navigate(['/userarea']);
    }   
    
  }

  refresh(): void 
  {
    location.reload();
  }

  private delay(ms: number)
  {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

}
