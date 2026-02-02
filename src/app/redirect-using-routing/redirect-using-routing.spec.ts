import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedirectUsingRouting } from './redirect-using-routing';

describe('RedirectUsingRouting', () => {
  let component: RedirectUsingRouting;
  let fixture: ComponentFixture<RedirectUsingRouting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedirectUsingRouting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedirectUsingRouting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
