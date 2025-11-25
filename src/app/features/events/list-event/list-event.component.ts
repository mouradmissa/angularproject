import { Component } from '@angular/core';
import { Event } from '../models/event';
import { DataService } from '../../../shared/services/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css',
})
export class ListEventComponent {
  searchItem: string = '';
  eventList: Event[] = [];
  filteredList: Event[] = [];

  // ✅ un seul constructeur
  constructor(
    private data: DataService,
    private router: Router
  ) {}

  participate(eventId: number, price: number) {
    this.router.navigate([`/events/participate/${eventId}/${price}`]);
  }

  ngOnInit() {
    this.eventList = this.data.getEventList();
    this.filteredList = this.eventList;
  }

  incLikes(event: Event) {
    event.nbrLike++;
  }

  buy(event: Event) {
    event.nbplaces--;
  }

  dateExpire(event: Event) {
    return new Date(event.date) < new Date();
  }

  filter() {
    return this.filteredList;
  }
}
