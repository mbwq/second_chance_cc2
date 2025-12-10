import { Routes } from '@angular/router';
import { DefaultTemplate } from './templates/default-template/default-template';
import { About } from './pages/about/about';
import { Homepage } from './pages/homepage/homepage';
import { Login } from './pages/login/login';
import { Profil } from './pages/profil/profil';
import { Register } from './pages/register/register';
import { SecondaryTemplate } from './templates/secondary-template/secondary-template';

export const routes: Routes = [
    {
    path: '',
    component: DefaultTemplate,
    children: [
      { path: '', component: Homepage },
      { path: 'about', component: About }
    ]
  },
  {
    path: '',
    component: SecondaryTemplate,
    children: [
      { path: 'login', component: Login },
      { path: 'profil', component: Profil },
      { path: 'register', component: Register}
    ]
  }
];
