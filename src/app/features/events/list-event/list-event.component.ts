import { Component } from '@angular/core';
<<<<<<< HEAD
import { Event } from '../../../models/event';
import { DataService } from '../../../shared/services/data.service';
=======
<<<<<<< HEAD
import { Event } from '../../../models/event';
import { DataService } from '../../../shared/services/data.service';
=======
import { Event } from '../models/event';
import { DataService } from '../../../shared/services/data.service';
import { Router } from '@angular/router';
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css',
})
export class ListEventComponent {
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  searchItem: string = ' ';
  eventList: Event[] = [];
  filteredList: Event[] = [];
  constructor(private data: DataService) {}
  //increment nbLikes

  ngOnInit() {
       this.data.getAllEventsFromBacked().subscribe(
      (res) => (this.eventList = res))
      console.log(this.eventList)

  }
  incLikes(event: Event) {
    return event.nbLikes++;
  }

  buy(event: Event) {
    return event.nbPlaces--;
<<<<<<< HEAD
=======
=======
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
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  }

  dateExpire(event: Event) {
    return new Date(event.date) < new Date();
  }

  filter() {
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
    console.log(this.filteredList);
    return this.eventList.filter(
        (eventItem) =>
          eventItem.title
            .toLowerCase()
            .includes(this.searchItem.toLowerCase()) ||
          eventItem.place.toLowerCase().includes(this.searchItem.toLowerCase())
      );
   
  }
  }
<<<<<<< HEAD
=======
=======
    return this.filteredList;
  }
}
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
