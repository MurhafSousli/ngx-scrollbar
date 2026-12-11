import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgScrollbar } from 'ngx-scrollbar';

describe('Overscroll behavior styles', () => {
  let component: NgScrollbar;
  let fixture: ComponentFixture<NgScrollbar>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NgScrollbar);
    fixture.autoDetectChanges();
    component = fixture.componentInstance;
  });

  it('should contain scroll chaining by default', () => {
    expect(component.nativeElement).toHaveStyle({
      overscrollBehavior: 'contain'
    });
  });

  it('should allow overriding the overscroll behavior using the CSS variable', () => {
    component.nativeElement.style.setProperty('--scrollbar-overscroll-behavior', 'auto');

    expect(component.nativeElement).toHaveStyle({
      overscrollBehavior: 'auto'
    });
  });
});
