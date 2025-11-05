import { Routes } from '@angular/router';
import { DoacaoRoupasComponent } from './pages/doacao-roupas/doacao-roupas';
import { AgendamentoConfirmadoComponent } from './pages/agendamento-confirmado/agendamento-confirmado';
import { SobreNosComponent } from './pages/sobre-nos/sobre-nos';

export const routes: Routes = [
  { path: '', redirectTo: 'doar', pathMatch: 'full' },
  { path: 'doar', component: DoacaoRoupasComponent },
  { path: 'confirmacao', component: AgendamentoConfirmadoComponent },
  { path: 'sobre-nos', component: SobreNosComponent },
  { path: '**', redirectTo: 'doar' }
];
