import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FindFood } from './find-food';

describe('FindFood', () => {
  let component: FindFood;
  let fixture: ComponentFixture<FindFood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FindFood],
    }).compileComponents();

    fixture = TestBed.createComponent(FindFood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
