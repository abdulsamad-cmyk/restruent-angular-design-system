import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { HeroBannerComponent } from '../../shared/components/hero-banner/hero-banner.component';
import { MenuCardComponent } from '../../shared/components/menu-card/menu-card.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MatTabsModule, HeroBannerComponent, MenuCardComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {
  categories = [
    {
      name: 'Appetizers',
      items: [
        { name: 'Burrata Caprese', description: 'Fresh burrata with heirloom tomatoes, basil, and aged balsamic', price: '$18', tags: ['Vegetarian'] },
        { name: 'Tuna Tartare', description: 'Yellowfin tuna with avocado, sesame, and ponzu dressing', price: '$22', tags: ['Gluten-Free'] },
        { name: 'French Onion Soup', description: 'Classic caramelized onion broth with gruyère crouton', price: '$16', tags: [] },
        { name: 'Seared Scallops', description: 'Diver scallops with cauliflower purée and brown butter', price: '$24', tags: ['Gluten-Free'] },
      ]
    },
    {
      name: 'Mains',
      items: [
        { name: 'Truffle Risotto', description: 'Arborio rice with black truffle, parmesan, and aged balsamic', price: '$32', tags: ['Vegetarian', 'Signature'] },
        { name: 'Pan-Seared Salmon', description: 'Atlantic salmon with lemon butter, asparagus, and wild rice', price: '$38', tags: ['Gluten-Free'] },
        { name: 'Wagyu Tenderloin', description: 'A5 wagyu with truffle mash, seasonal vegetables, and red wine jus', price: '$65', tags: ['Signature'] },
        { name: 'Lobster Thermidor', description: 'Maine lobster in creamy cognac sauce with gruyère gratin', price: '$55', tags: ['Seafood'] },
        { name: 'Duck Confit', description: 'Slow-cooked duck leg with cherry gastrique and roasted root vegetables', price: '$42', tags: [] },
        { name: 'Herb-Crusted Lamb', description: 'Rack of lamb with rosemary jus, roasted garlic, and potato gratin', price: '$48', tags: ['Signature'] },
      ]
    },
    {
      name: 'Desserts',
      items: [
        { name: 'Crème Brûlée', description: 'Classic vanilla custard with caramelized sugar crust', price: '$14', tags: ['Vegetarian'] },
        { name: 'Chocolate Fondant', description: 'Warm molten chocolate cake with vanilla bean ice cream', price: '$16', tags: [] },
        { name: 'Tarte Tatin', description: 'Caramelized apple tart with crème fraîche', price: '$15', tags: ['Vegetarian'] },
        { name: 'Cheese Selection', description: 'Artisan cheese board with fig compote and honeycomb', price: '$22', tags: ['Vegetarian'] },
      ]
    },
    {
      name: 'Drinks',
      items: [
        { name: 'Signature Martini', description: 'House-infused gin with elderflower and citrus', price: '$18', tags: ['Signature'] },
        { name: 'Old Fashioned', description: 'Bourbon, angostura bitters, orange peel, and demerara', price: '$16', tags: [] },
        { name: 'Wine by the Glass', description: 'Ask about our rotating selection of reds, whites, and rosés', price: 'From $14', tags: [] },
        { name: 'Artisan Mocktail', description: 'Seasonal non-alcoholic cocktail crafted by our mixologist', price: '$12', tags: ['Non-Alcoholic'] },
      ]
    }
  ];
}
