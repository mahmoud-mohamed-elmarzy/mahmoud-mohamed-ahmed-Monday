import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blogs } from './blogs/blogs';
import { Notfound } from './notfound/notfound';
import { Mastering } from './blogs/mastering/mastering';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'blogs', component: Blogs },
  { path: 'blogs/:slug', component: Mastering },
  {path:"about",component:About},
  { path: '**', component: Notfound },
];

