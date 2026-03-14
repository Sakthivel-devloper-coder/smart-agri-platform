import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CropPlanningComponent } from './crop-planning.component';

describe('CropPlanningComponent', () => {
  let component: CropPlanningComponent;
  let fixture: ComponentFixture<CropPlanningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CropPlanningComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CropPlanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
