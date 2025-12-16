import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Business } from './pages/business/business';
import { Banking } from './pages/business/banking/banking';
import { Contact } from './pages/contact/contact';
import { Aerospace } from './pages/business/aerospace/aerospace';
import { Industrial } from './pages/business/industrial/industrial';
import { Locomotive } from './pages/business/locomotive/locomotive';
import { Healthcare } from './pages/business/healthcare/healthcare';
import { Insurance } from './pages/business/insurance/insurance';


export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Main },
    { path: 'business', component: Business },
    { path: 'business/banking', component: Banking },
    { path: 'business/aerospace', component: Aerospace }, { path: 'business/industrial', component: Industrial },
    { path: 'business/locomotive', component: Locomotive },
    { path: 'business/healthcare', component: Healthcare },
    { path: 'business/insurance', component: Insurance },
    { path: 'contact', component: Contact }
];
