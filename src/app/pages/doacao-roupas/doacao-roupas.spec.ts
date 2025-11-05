import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoacaoRoupas } from './doacao-roupas';

describe('DoacaoRoupas', () => {
  let component: DoacaoRoupas;
  let fixture: ComponentFixture<DoacaoRoupas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoacaoRoupas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoacaoRoupas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
