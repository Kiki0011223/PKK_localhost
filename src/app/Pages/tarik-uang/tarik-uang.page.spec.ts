import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarikUangPage } from './tarik-uang.page';

describe('TarikUangPage', () => {
  let component: TarikUangPage;
  let fixture: ComponentFixture<TarikUangPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TarikUangPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
