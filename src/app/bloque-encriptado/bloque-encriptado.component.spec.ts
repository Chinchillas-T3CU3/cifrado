import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BloqueEncriptadoComponent } from './bloque-encriptado.component';

describe('BloqueEncriptadoComponent', () => {
  let component: BloqueEncriptadoComponent;
  let fixture: ComponentFixture<BloqueEncriptadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BloqueEncriptadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BloqueEncriptadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
