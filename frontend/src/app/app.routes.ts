import { Routes } from '@angular/router';
import { NoteList } from './pages/note-list/note-list';
import { NoteCreate } from './pages/note-create/note-create';
import { NoteView } from './pages/note-view/note-view';
import { NoteEdit } from './pages/note-edit/note-edit';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: '', component: NoteList, canActivate: [authGuard] },
  { path: 'create', component: NoteCreate, canActivate: [authGuard] },
  { path: 'note/:id', component: NoteView, canActivate: [authGuard] },
  { path: 'edit/:id', component: NoteEdit, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
