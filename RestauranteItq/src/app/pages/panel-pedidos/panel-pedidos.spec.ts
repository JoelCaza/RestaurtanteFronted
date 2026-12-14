import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PanelPedidos } from './panel-pedidos';

describe('PanelPedidos', () => {
  let component: PanelPedidos;
  let fixture: ComponentFixture<PanelPedidos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelPedidos],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelPedidos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
