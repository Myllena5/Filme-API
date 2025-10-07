import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Filme } from '../interfaces/filme';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Filmes {

  private http = inject(HttpClient);
  url = 'http://www.omdbapi.com/?';

  obterFilme(titulo: string): Observable<Filme>{
    const params = new HttpParams()
    .set('title', titulo)
    return this.http.get<Filme>(`${this.url}/t=`, {params})
  }

  obterListaFilme(titulo: string): Observable<Filme[]>{
    return this.http.get<Filme[]>('http://')
  }
  

}
