import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegistroComponent } from './registro/registro';
import { IndexUsuarioComponent } from './index-usuario/index-usuario';
import { IndexAdministradorComponent } from './index-administrador/index-administrador';
import { IndexCapitanComponent } from './index-capitan/index-capitan';
import { IndexArbitroComponent } from './index-arbitro/index-arbitro';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'index_usuario', component: IndexUsuarioComponent },
  { path: 'index_administrador', component: IndexAdministradorComponent },
  { path: 'index_capitan', component: IndexCapitanComponent },
  { path: 'index_arbitro', component: IndexArbitroComponent },
  { path: '**', redirectTo: 'login' }
];
