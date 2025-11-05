import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendamentoConfirmado } from './agendamento-confirmado';

describe('AgendamentoConfirmado', () => {
  let component: AgendamentoConfirmado;
  let fixture: ComponentFixture<AgendamentoConfirmado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendamentoConfirmado]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgendamentoConfirmado);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
