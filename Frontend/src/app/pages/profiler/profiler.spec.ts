import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profiler } from './profiler';

describe('Profiler', () => {
  let component: Profiler;
  let fixture: ComponentFixture<Profiler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profiler]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Profiler);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
