import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CategoriesComponent } from './categories/categories.component';
import { UserareaComponent } from './userarea/userarea.component';
import { ExpensesComponent } from './expenses/expenses.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'userarea', component: UserareaComponent },
  { path: 'signup', component: UserareaComponent },
  { path: 'expenses', component: ExpensesComponent },
  { path: 'expenses/:pageNo', component: ExpensesComponent },
  { path: 'expenses/category/:categoryId', component: ExpensesComponent },
  { path: 'expenses/category/:categoryId/:pageNo', component: ExpensesComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
