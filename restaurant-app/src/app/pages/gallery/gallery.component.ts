import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroBannerComponent } from '../../shared/components/hero-banner/hero-banner.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, HeroBannerComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  galleryItems = [
    { emoji: '🍽️', label: 'Dining Hall', span: 'wide' },
    { emoji: '🥘', label: 'Chef\'s Special', span: 'normal' },
    { emoji: '🍷', label: 'Wine Cellar', span: 'normal' },
    { emoji: '🌿', label: 'Garden Terrace', span: 'normal' },
    { emoji: '🍰', label: 'Dessert Bar', span: 'normal' },
    { emoji: '🕯️', label: 'Private Dining', span: 'wide' },
    { emoji: '🍣', label: 'Sushi Counter', span: 'normal' },
    { emoji: '☕', label: 'Lounge Area', span: 'normal' },
  ];
}
