import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-agendamento-confirmado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './agendamento-confirmado.html',
  styleUrl: './agendamento-confirmado.scss',
})
export class AgendamentoConfirmadoComponent {}
