import { Component } from '@angular/core';
import { EnvironmentProviders, Provider } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { provideNgxWebstorage, withSessionStorage } from 'ngx-webstorage';
import { authInterceptor } from './app/auth.interceptor';

@Component({ template: '', standalone: true })
class BlankComponent { }

const testProviders: (Provider | EnvironmentProviders)[] = [
  provideHttpClient(withInterceptors([authInterceptor])),
  provideHttpClientTesting(),
  provideRouter([{ path: 'userarea', component: BlankComponent }]),
  provideNgxWebstorage(withSessionStorage())
];

export default testProviders;
