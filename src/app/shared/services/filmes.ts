import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Filme } from '../interfaces/filme';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Filmes {

  private http = inject(HttpClient);
  url = 'http://www.omdbapi.com/';
  api_key = '5367c73a';

  obterFilme(titulo: string): Observable<Filme>{
    return this.http.get<Filme>(`${this.url}?t=${titulo}&apikey=${this.api_key}`)
  }

  obterListaFilme(titulo: string): Observable<Filme[]>{
    return this.http.get<Filme[]>(`${this.url}?s=${titulo}&apikey=${this.api_key}`).pipe(
      map(response =>{
        if(response.Response === "True"){
          return response.Search;
        } else {
          return []
        }
      })
    )
  }
  

}
