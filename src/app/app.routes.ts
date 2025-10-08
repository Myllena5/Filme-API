import { Routes } from '@angular/router';
import { BuscarFilme } from './components/buscar-filme/buscar-filme';
import { BuscarFilmes } from './components/buscar-filmes/buscar-filmes';

export const routes: Routes = [
    {
        path: 'inicio',
        component: BuscarFilme,
    },
    {
        path: 'buscarLista',
        component: BuscarFilmes
    },
    {
        path: '',
        redirectTo: '/inicio',
        pathMatch: 'full'
    }

];
