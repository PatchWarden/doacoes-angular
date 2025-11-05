import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type Metodo = 'retirada' | 'ponto';

@Component({
  selector: 'app-doacao-roupas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doacao-roupas.html',
  styleUrl: './doacao-roupas.scss',
})
export class DoacaoRoupasComponent {
  tipo = '';
  condicao = '';
  quantidade: number | null = null;
  metodo: Metodo = 'retirada';
  endereco = '';

  constructor(private router: Router) {}

  confirmar() {
    this.router.navigateByUrl('/confirmacao');
  }
}
