import { Routes } from '@angular/router';
import { ApartmentsForRentComponent } from './apartments-for-rent/apartments-for-rent';
import { VocationApartmentsComponent } from './vocation-apartments/vocation-apartments';
import { ApartmentsForSaleComponent } from './apartments-for-sale/apartments-for-sale';
import { SubscriptionComponent } from './subscription/subscription';
import { FinishComponent } from './finish/finish';

export const routes: Routes = [
    { path: '', component: SubscriptionComponent },
    { path: 'rent', component: ApartmentsForRentComponent },
    { path: 'sale', component: ApartmentsForSaleComponent },
    { path: 'vocation', component: VocationApartmentsComponent },
    { path: 'subscription', component: SubscriptionComponent },
    { path: 'finish', component: FinishComponent }
];
