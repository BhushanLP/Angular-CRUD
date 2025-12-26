import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicValiComponent } from './dynamic-vali.component';

describe('DynamicValiComponent', () => {
  let component: DynamicValiComponent;
  let fixture: ComponentFixture<DynamicValiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicValiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicValiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
