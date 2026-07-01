import { Routes } from '@angular/router';
import { EnquiryComponent } from './pages/enquiry/enquiry.component';
import { ServicesComponent } from './pages/services/services.component';
import { NewEnquiryComponent } from './pages/new-enquiry/new-enquiry.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'new-enquiry',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'service',
    component: ServicesComponent,
    canActivate: [authGuard]
  },
  {
    path: 'enquiry',
    component: EnquiryComponent,
    canActivate: [authGuard]
  },
  {
    path: 'new-enquiry',
    component: NewEnquiryComponent
  },
  {
    path: '**',
    redirectTo: 'new-enquiry'
  }
];
