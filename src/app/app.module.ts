import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CategoriesComponent } from './categories/categories.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { UserareaComponent } from './userarea/userarea.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { provideNgxWebstorage, withSessionStorage } from 'ngx-webstorage';
import { ExpensesComponent } from './expenses/expenses.component';
import { authInterceptor } from './auth.interceptor';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { ReportsComponent } from './reports/reports.component';
import { CalendarComponent } from './calendar/calendar.component';
import { SheetComponent } from './sheet/sheet.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { ConsentBannerComponent } from './consent/consent.component';
import { IconComponent } from './icon/icon.component';
import { TranslatePipe } from './i18n/translate.pipe';

@NgModule({
  declarations: [
    AppComponent,
    CategoriesComponent,
    UserDetailComponent,
    UserareaComponent,
    ExpensesComponent,
    HomeComponent,
    ContactComponent,
    ReportsComponent,
    CalendarComponent,
    SheetComponent,
    PrivacyComponent,
    ConsentBannerComponent,
    IconComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    TranslatePipe
  ],
  providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
    provideNgxWebstorage(withSessionStorage())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
