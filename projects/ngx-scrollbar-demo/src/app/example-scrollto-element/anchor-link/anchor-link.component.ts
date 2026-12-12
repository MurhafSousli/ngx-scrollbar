import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollAnchor } from '../scroll-anchor.directive';
import { MatAnchor } from '@angular/material/button';

@Component({
  selector: 'anchor-link',
  templateUrl: './anchor-link.component.html',
  styleUrl: './anchor-link.component.scss',
  imports: [RouterLink, MatAnchor]
})
export class AnchorLinkComponent {
  @Input() links: ScrollAnchor[];
  @Input() activeLinkId: string;
}
