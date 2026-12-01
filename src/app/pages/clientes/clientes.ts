import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-clientes',
  imports: [FormsModule, RouterLink],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class Clientes implements OnInit {
  private readonly clienteService = inject(ClienteService);

  clientes: Cliente[] = [];
  busca = '';
  carregando = false;
  erro = '';
  mensagem = '';

  get clientesFiltrados(): Cliente[] {
    const termo = this.busca.trim().toLocaleLowerCase();
    if (!termo) return this.clientes;
    return this.clientes.filter((cliente) =>
      `${cliente.nome} ${cliente.email} ${cliente.telefone ?? ''}`.toLocaleLowerCase().includes(termo),
    );
  }

  ngOnInit(): void {
    this.carregar();
  }

  remover(cliente: Cliente): void {
    if (cliente.id === undefined || !window.confirm(`Deseja remover o cadastro de ${cliente.nome}?`)) return;

    this.erro = '';
    this.mensagem = '';
    this.clienteService.remover(cliente.id).subscribe({
      next: () => {
        this.clientes = this.clientes.filter((item) => item.id !== cliente.id);
        this.mensagem = 'Cadastro removido com sucesso.';
      },
      error: () => {
        this.erro = 'Não foi possível remover este cadastro. Verifique se a API está em execução e tente novamente.';
      },
    });
  }

  private carregar(): void {
    this.carregando = true;
    this.erro = '';
    this.clienteService.listar().subscribe({
      next: (clientes) => {
        this.clientes = clientes;
        this.carregando = false;
      },
      error: () => {
        this.carregando = false;
        this.erro = 'Não foi possível carregar os clientes. Inicie a API com "npm run api" e tente novamente.';
      },
    });
  }
}
