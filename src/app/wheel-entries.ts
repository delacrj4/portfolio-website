import { Directive, output } from '@angular/core';

@Directive({
  selector: '[appWheelEntries]',
  host: { '(wheel)': 'onWheel($event)' },
})
export class WheelEntries {
  readonly entryStep = output<number>();

  private lastWheelTime = -Infinity;

  protected onWheel(event: WheelEvent): void {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    // Treat trackpad momentum as part of the same gesture.
    const startsGesture = event.timeStamp - this.lastWheelTime > 160;
    this.lastWheelTime = event.timeStamp;
    event.preventDefault();

    if (startsGesture) this.entryStep.emit(Math.sign(event.deltaY));
  }
}
