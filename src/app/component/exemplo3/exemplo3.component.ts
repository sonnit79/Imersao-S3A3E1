import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';

export interface Produto {
  id: number;
  nome: string;
  preco: string | number;
}
@Component({
  selector: 'app-exemplo3',
  imports: [ CommonModule, ReactiveFormsModule],
  templateUrl: './exemplo3.component.html',
  styleUrl: './exemplo3.component.css'
})


export class Exemplo3Component {

    private formBuilderCliente = inject(FormBuilder);
    private formBuilderProduto = inject(FormBuilder);

    clienteCadastrado = signal('');

    listaProdutos = signal<Produto[]>([]);

    cliente = signal('');

    formCliente = this.formBuilderCliente.group({
      nome:['',[Validators.required,Validators.minLength(3)]],
    })

    formProduto = this.formBuilderProduto.group({
      nome:['',[Validators.required,Validators.minLength(3)]],
      preco:['',[Validators.required,Validators.min(0.01)]],
  })
    
    salvarCliente(){
      if(this.formCliente.valid){
        this.clienteCadastrado.set(this.formCliente.value.nome || '');
        console.log(`Cliente cadastrado: ${this.formCliente.value.nome}`);     
      }
    }

  
    adicionarProduto(){
        this.listaProdutos.update((produtos) => [
          ...produtos,
          {
            id: produtos.length + 1,
            nome: this.formProduto.value.nome || '',
            preco: this.formProduto.value.preco || 0
          }
        ]);
    }
   
    excluirProduto(id:any){
       this.listaProdutos.update((listaAtual) => listaAtual.filter(produto => produto.id !== id));
    }
}
