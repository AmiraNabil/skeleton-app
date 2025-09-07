import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.css'],
})
export class SkeletonComponent implements OnInit {
  users: any[] = [];
  products: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.getUsers();
    this.getProducts();
  }

  getUsers(): void {
    this.dataService.getUsers().subscribe((res) => {
      this.users = res;
    });
  }

  getProducts(): void {
    this.dataService.getProducts().subscribe((res) => {
      this.products = res;
    });
  }
}
