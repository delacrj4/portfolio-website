import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Experience } from './experience';
import { buildExperienceTimeline, experienceEntries } from './experience-data';

describe('Experience', () => {
  let component: Experience;
  let fixture: ComponentFixture<Experience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experience],
    }).compileComponents();

    fixture = TestBed.createComponent(Experience);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('moves directly between covered months at a role boundary', async () => {
    const page: HTMLElement = fixture.nativeElement;
    const slider = page.querySelector<HTMLInputElement>('input[type="range"]')!;
    expect(slider.getAttribute('aria-valuetext')).toBe('Dec 2025');
    expect(page.querySelector('article h2')?.textContent).toBe('Sample role C');

    slider.value = '16';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
    expect(slider.getAttribute('aria-valuetext')).toBe('May 2022');
    expect(page.querySelector('article h2')?.textContent).toBe('Sample role A');

    slider.value = '17';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
    expect(slider.getAttribute('aria-valuetext')).toBe('Sep 2022');
    expect(page.querySelector('article h2')?.textContent).toBe('Sample role B');
  });

  it('derives range and years from a newly added ongoing role', () => {
    const timeline = buildExperienceTimeline([
      ...experienceEntries,
      { title: 'New role', company: 'Example', detail: '', start: '2027-02' },
    ], new Date(2027, 3, 1));

    expect(timeline.years).toEqual([2027, 2025, 2024, 2023, 2022, 2021]);
    expect(timeline.months[timeline.lastPosition]).toBe(2027 * 12 + 3);
    expect(timeline.months).not.toContain(2026 * 12);
  });
});
