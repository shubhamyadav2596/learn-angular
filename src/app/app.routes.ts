import { Routes } from '@angular/router';
import { Profile } from './profile/profile';
import { canDeactivateGuard } from './can-deactivate-guard';
import { Home } from './home/home';

export const routes: Routes = [

    {path: 'home', component: Home},

    {path: 'profile', component: Profile, canDeactivate: [canDeactivateGuard]},

];
