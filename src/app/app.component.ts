import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComputerItemsComponent } from './components/computer-items/computer-items.component';
import { IComputer } from './models/product.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ComputerItemsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  products: IComputer[] = [
    {
      id: 1,
      name: 'Wireless Mouse',
      price: 25,
      discountPrice: 20
    },
    {
      id: 2,
      name: 'Mechanical Keyboard',
      price: 80
    },
    {
      id: 3,
      name: 'USB-C Hub',
      price: 45,
      discountPrice: 40
    },
    {
      id: 4,
      name: 'HD Monitor',
      price: 150
    },
    {
      id: 5,
      name: 'Laptop Stand',
      price: 35,
      discountPrice: 30
    }
  ];
}
