import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

export interface Spacer {
  verticalSpacing: string;
  horizontalSpacing: string;
}

@Component({
  selector: 'app-spacer',
  imports: [CommonModule],
  templateUrl: './spacer.html',
})
export class SpacerComponent {
  spacing = input.required<Spacer>();
}
