import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CategoriesComponent } from './categories/categories.component';
import { UserareaComponent } from './userarea/userarea.component';
import { ExpensesComponent } from './expenses/expenses.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { ReportsComponent } from './reports/reports.component';
import { CalendarComponent } from './calendar/calendar.component';
import { SheetComponent } from './sheet/sheet.component';
import { PrivacyComponent } from './privacy/privacy.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'userarea', component: UserareaComponent },
  { path: 'signup', component: UserareaComponent },
  { path: 'expenses', component: ExpensesComponent },
  { path: 'expenses/:pageNo', component: ExpensesComponent },
  { path: 'expenses/category/:categoryId', component: ExpensesComponent },
  { path: 'expenses/category/:categoryId/:pageNo', component: ExpensesComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'sheet', component: SheetComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
