import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastar.html',
  styleUrl: './cadastar.css',
})
export class Cadastar implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly clienteService = inject(ClienteService);

  nome = '';
  email = '';
  telefone = '';
  clienteId: string | null = null;
  carregando = false;
  salvando = false;
  erro = '';

  get editando(): boolean {
    return this.clienteId !== null;
  }

  ngOnInit(): void {
    this.clienteId = this.route.snapshot.paramMap.get('id');
    if (this.clienteId) {
      this.carregarCliente(this.clienteId);
    }
  }

  salvar(): void {
    if (this.salvando) return;

    this.salvando = true;
    this.erro = '';
    const cliente: Omit<Cliente, 'id'> = {
      nome: this.nome.trim(),
      email: this.email.trim(),
      telefone: this.telefone.trim(),
    };
    const operacao = this.clienteId
      ? this.clienteService.atualizar(this.clienteId, cliente)
      : this.clienteService.criar(cliente);

    operacao.subscribe({
      next: () => {
        this.salvando = false;
        void this.router.navigate(['/clientes']);
      },
      error: () => {
        this.salvando = false;
        this.erro = 'Não foi possível salvar. Verifique se a API está em execução e tente novamente.';
      },
    });
  }

  private carregarCliente(id: string): void {
    this.carregando = true;
    this.clienteService.buscar(id).subscribe({
      next: (cliente) => {
        this.nome = cliente.nome;
        this.email = cliente.email;
        this.telefone = cliente.telefone ?? '';
        this.carregando = false;
      },
      error: () => {
        this.carregando = false;
        this.erro = 'Não foi possível carregar este cadastro. Confira a API ou volte para a lista de clientes.';
      },
    });
  }
}
