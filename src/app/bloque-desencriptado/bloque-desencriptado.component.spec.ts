import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BloqueDesencriptadoComponent } from './bloque-desencriptado.component';

describe('BloqueDesencriptadoComponent', () => {
  let component: BloqueDesencriptadoComponent;
  let fixture: ComponentFixture<BloqueDesencriptadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BloqueDesencriptadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BloqueDesencriptadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
