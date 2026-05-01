import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { PageNotFound } from './page-not-found/page-not-found';
import { Home } from './home/home';

export const routes: Routes = [
    // wild card route for a 404 page
    {path: '', component: Home},
    { path: '**', component: PageNotFound }
];
