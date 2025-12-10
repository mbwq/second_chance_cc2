import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondaryTemplate } from './secondary-template';

describe('SecondaryTemplate', () => {
  let component: SecondaryTemplate;
  let fixture: ComponentFixture<SecondaryTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondaryTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondaryTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
