import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignacionesPageComponent } from './asignaciones-page.component';

describe('AsignacionesPageComponent', () => {
  let component: AsignacionesPageComponent;
  let fixture: ComponentFixture<AsignacionesPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsignacionesPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignacionesPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
