import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div class="app-card-content">
      {{ x }}
    </div>
  `,
  styleUrls: ['./card.component.scss'],
})
export class CardComponent {

  @Input() x: number;
  @Input() y: number;

}
