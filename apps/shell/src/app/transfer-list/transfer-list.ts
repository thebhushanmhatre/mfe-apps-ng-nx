import { Component, computed, signal } from '@angular/core';

interface TransferItem {
  id: number;
  name: string;
  selected: boolean;
}

@Component({
  selector: 'app-transfer-list',
  imports: [],
  templateUrl: './transfer-list.html',
  styleUrl: './transfer-list.css',
})
export class TransferList {
  leftList: TransferItem[] = [
    { id: 1, name: 'Item 1', selected: false },
    { id: 2, name: 'Item 2', selected: false },
    { id: 3, name: 'Item 3', selected: false },
    { id: 4, name: 'Item 4', selected: false },
  ];

  rightList: TransferItem[] = [
    { id: 5, name: 'Item 5', selected: false },
    { id: 6, name: 'Item 6', selected: false },
    { id: 7, name: 'Item 7', selected: false },
    { id: 8, name: 'Item 8', selected: false },
  ];

  toggleSelection(item: TransferItem): void {
    item.selected = !item.selected;
  }

  // Transfer selected items (single arrow)
  transferSelectedLeftToRight(): void {
    const selected = this.leftList.filter((item) => item.selected);
    this.leftList = this.leftList.filter((item) => !item.selected);
    this.rightList.push(...selected);
  }

  transferSelectedRightToLeft(): void {
    const selected = this.rightList.filter((item) => item.selected);
    this.rightList = this.rightList.filter((item) => !item.selected);
    this.leftList.push(...selected);
  }

  // Transfer all items (double arrow)
  transferAllLeftToRight(): void {
    this.rightList.push(...this.leftList);
    this.leftList = [];
  }

  transferAllRightToLeft(): void {
    this.leftList.push(...this.rightList);
    this.rightList = [];
  }

  // Button disabled states
  get leftHasSelected(): boolean {
    return this.leftList.some((item) => item.selected);
  }

  get rightHasSelected(): boolean {
    return this.rightList.some((item) => item.selected);
  }

  get leftHasItems(): boolean {
    return this.leftList.length > 0;
  }

  get rightHasItems(): boolean {
    return this.rightList.length > 0;
  }
}
