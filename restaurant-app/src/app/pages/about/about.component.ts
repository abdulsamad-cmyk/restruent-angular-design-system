import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { HeroBannerComponent } from '../../shared/components/hero-banner/hero-banner.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, MatIconModule, HeroBannerComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  values = [
    { icon: 'eco', title: 'Farm to Table', description: 'We source ingredients directly from local farms and artisan producers within 100 miles.' },
    { icon: 'emoji_objects', title: 'Culinary Innovation', description: 'Classic French techniques meet modern creativity in every dish we serve.' },
    { icon: 'groups', title: 'Warm Hospitality', description: 'Every guest is family. We craft personalized experiences for every visit.' },
    { icon: 'favorite', title: 'Passion First', description: 'Our team is united by a deep love for food, wine, and the art of gathering.' },
  ];

  team = [
    { name: 'Antoine Durand', role: 'Executive Chef & Founder', bio: 'With 25 years of culinary mastery across Michelin-starred kitchens in Paris and New York.' },
    { name: 'Marie Leclerc', role: 'Pastry Chef', bio: 'Trained at Le Cordon Bleu, Marie brings artistry and precision to every dessert.' },
    { name: 'David Kim', role: 'Sommelier', bio: 'A certified Master Sommelier with a passion for pairing wines with unforgettable meals.' },
  ];
}
