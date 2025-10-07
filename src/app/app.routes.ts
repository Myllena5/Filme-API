import { Routes } from '@angular/router';
import { BuscarFilme } from './components/buscar-filme/buscar-filme';

export const routes: Routes = [
    {
        path: 'inicio',
        component: BuscarFilme,
    },
    {
        path: '',
        redirectTo: '/inicio',
        pathMatch: 'full'
    }

];
