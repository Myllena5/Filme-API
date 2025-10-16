import { Routes } from '@angular/router';
import { BuscarFilme } from './buscar-filme/buscar-filme';
import { BuscarListaFilmes } from './buscar-lista-filmes/buscar-lista-filmes';

export const routes: Routes = [
    {
        path: 'buscarFilme',
        component: BuscarFilme,
    },
    {
        path: 'buscarListaFilmes',
        component: BuscarListaFilmes
    },
    {
        path: '',
        redirectTo: '/buscarFilme',
        pathMatch: 'full'
    }

];
