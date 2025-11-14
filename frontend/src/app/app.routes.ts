import { Routes } from '@angular/router';
import { Menu } from './components/menu/menu';
import { MapPage } from './components/map-page/map-page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'menu'
  },

  {
    path: 'map/:numero',
    component: MapPage,
    title: 'Map'
  },

  {
    path: 'menu',
    component: Menu,
    title: 'Menu'
  },

  {
    path: '**',
    redirectTo: 'menu'
  }
];
