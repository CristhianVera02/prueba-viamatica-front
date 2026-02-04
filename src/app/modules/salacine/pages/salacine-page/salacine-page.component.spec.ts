import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalacinePageComponent } from './salacine-page.component';

describe('SalacinePageComponent', () => {
  let component: SalacinePageComponent;
  let fixture: ComponentFixture<SalacinePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalacinePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalacinePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
