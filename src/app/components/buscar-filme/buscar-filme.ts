import { Component } from '@angular/core';
import { FormBuilder, FormGroup, MinLengthValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { Filmes } from '../../shared/services/filmes';
import { Filme } from '../../shared/interfaces/filme';

@Component({
  selector: 'app-buscar-filme',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './buscar-filme.html',
  styleUrl: './buscar-filme.css'
})
export class BuscarFilme {

  filme!: Filme;
  form!: FormGroup;

  constructor(private service: Filmes,
    private fb: FormBuilder){
    this.form = this.fb.group({
      titulo: [null, [Validators.required, Validators.minLength(2)]]
    })
  }

  buscarFilme(){
    const titulo = this.form.get('titulo')?.value;

    if(titulo){
      this.service.obterFilme(titulo).subscribe({
        next: (res: any) => {
          this.filme = res.dados
        },
        error: () => {
          console.log('erro.')
        }
      })
    }
  }

}
