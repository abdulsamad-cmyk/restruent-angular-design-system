import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroBannerComponent } from '../../shared/components/hero-banner/hero-banner.component';
import { MenuCardComponent } from '../../shared/components/menu-card/menu-card.component';
import { TestimonialCardComponent } from '../../shared/components/testimonial-card/testimonial-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, HeroBannerComponent, MenuCardComponent, TestimonialCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  featuredDishes = [
    { name: 'Truffle Risotto', description: 'Arborio rice with black truffle, parmesan, and aged balsamic', price: '$32', tags: ['Vegetarian', 'Signature'] },
    { name: 'Pan-Seared Salmon', description: 'Atlantic salmon with lemon butter, asparagus, and wild rice', price: '$38', tags: ['Gluten-Free'] },
    { name: 'Wagyu Beef Tenderloin', description: 'A5 wagyu with truffle mash, seasonal vegetables, and red wine jus', price: '$65', tags: ['Signature', 'Chef\'s Pick'] },
    { name: 'Lobster Thermidor', description: 'Maine lobster in creamy cognac sauce with gruyère gratin', price: '$55', tags: ['Seafood'] },
  ];

  testimonials = [
    { quote: 'An extraordinary dining experience. Every dish tells a story of passion and craftsmanship.', author: 'Sarah Mitchell', role: 'Food Critic, NY Times', rating: 5 },
    { quote: 'The ambiance is enchanting and the truffle risotto is simply the best I have ever had.', author: 'James Chen', role: 'Regular Guest', rating: 5 },
    { quote: 'Perfect for celebrations. The staff made our anniversary dinner truly unforgettable.', author: 'Emily Roberts', role: 'Google Review', rating: 5 },
  ];

  features = [
    { icon: 'restaurant', title: 'Exquisite Cuisine', description: 'Farm-to-table ingredients crafted into extraordinary dishes' },
    { icon: 'wine_bar', title: 'Curated Wines', description: 'Hand-selected wines from the world\'s finest vineyards' },
    { icon: 'event_seat', title: 'Elegant Ambiance', description: 'Intimate setting designed for memorable dining moments' },
  ];
}
