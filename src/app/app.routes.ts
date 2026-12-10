import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { SipCalculator } from './sip-calculator/sip-calculator';

export const routes: Routes = [
    {path: 'home', component: Home}, 
    {path: 'about', component: About},
    {path: 'contact', component: Contact},
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: 'calculator', component: SipCalculator}
];