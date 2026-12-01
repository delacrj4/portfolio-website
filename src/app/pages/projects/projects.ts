import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = [
    {
      title: 'Developer Portfolio',
      summary: 'A home for my work and skills.',
      description: 'A personal site for sharing my work experience, technical skills, and projects.',
      technologies: ['Angular', 'TypeScript', 'SCSS'],
      repository: 'https://github.com/delacrj4/portfolio-website',
    },
    {
      title: 'Task Board',
      summary: 'Organize tasks by status.',
      description: 'A sample project concept for sorting tasks by status and seeing what needs attention.',
      technologies: ['Angular', 'TypeScript'],
    },
    {
      title: 'Budget Dashboard',
      summary: 'Track spending month by month.',
      description: 'A sample project concept for grouping expenses and comparing monthly totals.',
      technologies: ['TypeScript', 'CSS'],
    },
    {
      title: 'Recipe Finder',
      summary: 'Find meals by ingredient.',
      description: 'Search a sample recipe collection and save favorites for later.',
      technologies: ['Angular', 'TypeScript'],
    },
    {
      title: 'Trail Planner',
      summary: 'Map out a day hike.',
      description: 'Compare sample routes by distance and elevation and save a route to revisit.',
      technologies: ['TypeScript', 'CSS'],
    },
    {
      title: 'Reading List',
      summary: 'Keep track of books to read.',
      description: 'Sort a sample book collection by reading status and filter it by genre.',
      technologies: ['Angular', 'SCSS'],
    },
    {
      title: 'Weather Snapshot',
      summary: 'Compare forecasts by city.',
      description: 'View mock daily forecasts side by side and switch between temperature units.',
      technologies: ['TypeScript', 'CSS'],
    },
    {
      title: 'Habit Tracker',
      summary: 'See your habits across a week.',
      description: 'Mark daily habits complete and review a sample weekly activity summary.',
      technologies: ['Angular', 'TypeScript'],
    },
    {
      title: 'Photo Journal',
      summary: 'Browse photos by collection.',
      description: 'Explore a sample gallery organized by collection with space for captions and dates.',
      technologies: ['Angular', 'SCSS'],
    },
  ];

  private readonly index = signal(0);
  protected readonly project = computed(() => this.projects[this.index()]);

  protected openProject(index: number, details: HTMLDialogElement): void {
    this.index.set(index);
    details.showModal();
  }

  protected closeFromBackdrop(event: MouseEvent, details: HTMLDialogElement): void {
    if (event.target !== details) return;

    const { left, right, top, bottom } = details.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      details.close();
    }
  }
}
