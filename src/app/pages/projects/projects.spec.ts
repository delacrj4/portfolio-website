import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the selected project from the grid', async () => {
    const page: HTMLElement = fixture.nativeElement;
    const tiles = page.querySelectorAll<HTMLButtonElement>('.project-tile');
    const dialog = page.querySelector('dialog')!;
    const showModal = vi.fn();
    Object.defineProperty(dialog, 'showModal', { value: showModal });

    expect(tiles).toHaveLength(9);
    expect(tiles[8].textContent).toContain('Browse photos by collection.');
    tiles[8].click();
    await fixture.whenStable();

    expect(showModal).toHaveBeenCalledOnce();
    expect(dialog.querySelector('h2')?.textContent).toBe('Photo Journal');
  });

  it('dismisses the project only when the click is outside the dialog', () => {
    const page: HTMLElement = fixture.nativeElement;
    const dialog = page.querySelector('dialog')!;
    const close = vi.fn();
    Object.defineProperty(dialog, 'close', { value: close });
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(20, 20, 200, 200));

    dialog.dispatchEvent(new MouseEvent('click', { clientX: 40, clientY: 40 }));
    expect(close).not.toHaveBeenCalled();

    dialog.dispatchEvent(new MouseEvent('click', { clientX: 10, clientY: 40 }));
    expect(close).toHaveBeenCalledOnce();
  });
});
