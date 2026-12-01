import { Component } from '@angular/core';
import { MainLogoComponent } from '../main-logo/main-logo.component';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MainLogoComponent],
  selector: 'app-stories',
  styleUrl: './stories.component.css',
  templateUrl: './stories.component.html',
})
export class StoriesComponent {
  title: string = "Konkon's Stories";

  foxChapters: Map<number, string> = new Map([
    [1, 'The Gorge Below'],
    [2, 'Heading Home']
  ]);
}
