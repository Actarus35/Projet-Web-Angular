import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinJeu } from './fin-jeu';

describe('FinJeu', () => {
  let component: FinJeu;
  let fixture: ComponentFixture<FinJeu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinJeu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinJeu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
