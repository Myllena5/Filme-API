import { Component } from '@angular/core';
import { Filme } from '../../shared/interfaces/filme';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Filmes } from '../../shared/services/filmes';

@Component({
  selector: 'app-buscar-filmes',
  imports: [ReactiveFormsModule],
  templateUrl: './buscar-filmes.html',
  styleUrl: './buscar-filmes.css'
})
export class BuscarFilmes {
  filmes: Filme[] = [];
  form!: FormGroup;
  erro: boolean = false;
  isLoading: boolean = false;

  constructor(private service: Filmes,
    private fb: FormBuilder){
    this.form = this.fb.group({
      titulo: [null, [Validators.required, Validators.minLength(2)]]
    })
  }

  buscarFilme(){
    this.erro = false;
    const titulo = this.form.get('titulo')?.value;
    this.isLoading = true;

    if(titulo){
      this.service.obterListaFilme(titulo).subscribe({
        next: (res: any) => {
          this.filmes = res;
          this.isLoading = false;
          console.log(this.filmes)

          if(res.Response === 'False'){
            this.erro = true;
          }
        },
        error: () => {
          console.log('erro.')
          this.erro = true;
          this.isLoading = false;
        }
      })
    }
  }

  limparBusca(){
    this.form.reset();
    this.erro = false;
    this.isLoading = false;
    this.filme.Title = '';
  }

}
