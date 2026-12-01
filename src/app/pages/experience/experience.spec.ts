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

  it('keeps the selection expanded at both endpoints and marks role starts', async () => {
    const page: HTMLElement = fixture.nativeElement;
    const bars = page.querySelectorAll<HTMLElement>('.waveform span');
    const slider = page.querySelector<HTMLInputElement>('input[type="range"]')!;
    expect(page.querySelectorAll('.waveform .role-start')).toHaveLength(3);
    expect(page.querySelector('.year-marks')?.textContent).toContain('2025');
    expect(page.querySelector('.role-preview')).toBeNull();
    slider.focus();
    await fixture.whenStable();
    expect(page.querySelector('.role-preview')).toBeNull();
    slider.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    await fixture.whenStable();
    expect(page.querySelector('.role-preview strong')?.textContent).toBe('Cedar Peak Software');
    expect(page.querySelector('.role-preview time')?.textContent).toBe('May 2024');
    slider.dispatchEvent(new Event('pointerleave'));
    expect(document.activeElement).toBe(slider);
    await fixture.whenStable();
    expect(page.querySelector('.role-preview')).toBeNull();
    expect(bars[0].classList.contains('selected')).toBe(true);
    expect(parseFloat(bars[1].style.getPropertyValue('--bar-length'))).toBeGreaterThan(8);

    slider.value = '0';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();

    expect(bars[30].classList.contains('selected')).toBe(true);
    expect(parseFloat(bars[29].style.getPropertyValue('--bar-length'))).toBeGreaterThan(8);
  });
});
