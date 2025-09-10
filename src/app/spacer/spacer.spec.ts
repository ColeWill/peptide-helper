import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';

import { Spacer, SpacerComponent } from './spacer';

describe('Spacer', () => {
  let component: SpacerComponent;
  let fixture: ComponentFixture<SpacerComponent>;

  @Component({
    template: '<app-spacer [spacing]="spacing"></app-spacer>',
    imports: [SpacerComponent],
  })
  class TestHostComponent {
    spacing: Spacer = {
      verticalSpacing: 'my-2',
      horizontalSpacing: 'mx-2',
    };
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpacerComponent, TestHostComponent],
    }).compileComponents();
  });

  describe('with a valid spacing input', () => {
    beforeEach(() => {
      fixture = TestBed.createComponent(TestHostComponent);
      const hostComponent = fixture.componentInstance;
      hostComponent.spacing = {
        verticalSpacing: 'my-3',
        horizontalSpacing: 'mx-3',
      };
      fixture.detectChanges();

      const spacerElement = fixture.debugElement.query(
        (el) => el.componentInstance instanceof SpacerComponent,
      );
      component = spacerElement.componentInstance;
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should have spacing input', () => {
      expect(component.spacing()).toEqual({
        verticalSpacing: 'my-3',
        horizontalSpacing: 'mx-3',
      });
    });
  });
});
