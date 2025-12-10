import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Simule } from './simule';

describe('Simule', () => {
  let component: Simule;
  let fixture: ComponentFixture<Simule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Simule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Simule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
