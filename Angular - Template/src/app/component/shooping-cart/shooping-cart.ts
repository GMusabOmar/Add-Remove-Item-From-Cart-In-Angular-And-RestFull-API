import { Component, OnInit } from '@angular/core';
import { ItemCartService } from '../../services/itemcart-service';
import { ICart } from '../../services/general-objects';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-shooping-cart',
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './shooping-cart.html',
  styleUrl: './shooping-cart.css',
  standalone: true,
})
export class ShoopingCart implements OnInit {
  items: Array<ICart> = [];
  constructor(private shoopingcart: ItemCartService) {}
  ngOnInit(): void {
    this.items = this.shoopingcart.items;
    console.log(this.items.length);
  }
  RemoveItem(ItemID: number): boolean {
    if (this.shoopingcart.RemoveItem(ItemID)) {
      this.items = this.shoopingcart.items;
    }
    return false;
  }
}
