import { Component, computed, signal } from '@angular/core';

import { WheelEntries } from '../../wheel-entries';
import { buildExperienceTimeline, experienceEntries } from './experience-data';

@Component({
  imports: [WheelEntries],
  selector: 'app-experience',
  styleUrl: './experience.scss',
  templateUrl: './experience.html',
})
export class Experience {

  private readonly keyboardPreview = signal(false);
  private readonly hoverPosition = signal<number | null>(null);

  protected previewWaveform(event: PointerEvent, slider: HTMLInputElement): void {
    this.keyboardPreview.set(false);
    if (event.pointerType !== 'mouse') return;

    const bounds = slider.getBoundingClientRect();
    const vertical = getComputedStyle(slider).writingMode.startsWith('vertical');
    const fraction = vertical
      ? (bounds.bottom - event.clientY) / bounds.height
      : (event.clientX - bounds.left) / bounds.width;

    this.hoverPosition.set(Math.max(0, Math.min(this.lastPosition, fraction * this.lastPosition)));
  }

  protected clearWaveformPreview(): void {
    this.hoverPosition.set(null);
    this.keyboardPreview.set(false);
  }

  protected previewFromKeyboard(event: KeyboardEvent): void {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) return;

    this.hoverPosition.set(null);
    this.keyboardPreview.set(true);
  }

  private readonly monthFormat = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  private readonly timeline = buildExperienceTimeline(experienceEntries);
  protected readonly years = this.timeline.years;
  protected readonly lastPosition = this.timeline.lastPosition;
  protected readonly position = signal(this.lastPosition);
  private readonly month = computed(() => this.timeline.months[this.position()]);

  private readonly roleMarkers = [...this.timeline.roles].reverse().map((role) => {
    const bar = this.barIndex(this.timeline.months.indexOf(role.first));
    return { role, bar, offset: ((bar + 0.5) / 31) * 100 + '%' };
  });

  protected readonly previewMarker = computed(() => {
    const hover = this.hoverPosition();
    if (hover === null) {
      return this.keyboardPreview()
        ? this.roleMarkers.find(({ role }) => role === this.activeRoles()[0])
        : undefined;
    }

    const bar = this.barIndex(hover);
    return this.roleMarkers.find((marker) => marker.bar === bar)
      ?? this.roleMarkers.find((marker) => Math.abs(marker.bar - bar) === 1);
  });

  private readonly roleStartBars = new Set(this.roleMarkers.map(({ bar }) => bar));

  private barIndex(position: number): number {
    return Math.round(30 * (1 - position / Math.max(1, this.lastPosition)));
  }

  protected readonly waveform = computed(() =>
    Array.from({ length: 31 }, (_, index) => {
      const barPosition = this.lastPosition * (1 - index / 30);
      const selectedDistance = Math.abs(barPosition - this.position());
      const hoverDistance = Math.abs(barPosition - (this.hoverPosition() ?? this.position()));
      const distance = Math.min(selectedDistance, hoverDistance);
      const emphasis = Math.max(0, 1 - distance / 12);
      const variation = 0.58 + 0.42 * Math.abs(Math.sin(index * 2.4));

      return {
        length: 8 + Math.round(36 * emphasis * variation),
        selected: index === this.barIndex(this.position()),
        roleStart: this.roleStartBars.has(index),
        expanded: this.previewMarker()?.bar === index,
      };
    }),
  );

  protected readonly selectedDate = computed(() => this.month() === undefined ? '' : this.formatMonth(this.month()));
  protected readonly activeRoles = computed(() =>
    this.timeline.roles.filter(({ first, last }) => this.month() >= first && this.month() <= last),
  );


  protected step(direction: number): void {
    const month = this.month();
    const stops = this.timeline.stops;
    const currentStop = stops.findIndex((stop) => stop >= month);
    const nextStop = stops[currentStop - Math.sign(direction)];

    if (nextStop !== undefined) this.position.set(this.timeline.months.indexOf(nextStop));
  }

  protected formatMonth(month: number): string {
    return this.monthFormat.format(new Date(Date.UTC(Math.floor(month / 12), month % 12, 1)));
  }
}
