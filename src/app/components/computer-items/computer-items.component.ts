import { Component, input } from '@angular/core';
import { IComputer } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-computer-items',
  imports: [CurrencyPipe],
  templateUrl: './computer-items.component.html',
  styleUrl: './computer-items.component.scss'
})
export class ComputerItemsComponent {
  public product = input.required<IComputer>();
}
