import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.scss'
})
export class HeroBannerComponent {
  @Input() overline = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() ctaText = 'Reserve a Table';
  @Input() ctaLink = '/contact';
  @Input() backgroundUrl = '';
}
