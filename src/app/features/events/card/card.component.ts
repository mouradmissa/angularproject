<<<<<<< HEAD
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Event } from '../../../models/event';
=======
<<<<<<< HEAD
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Event } from '../../../models/event';
=======
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Event } from '../models/event';
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() event!: Event; //  indiquer à la carde qu'elle va reçevoir des doinnées depuis le composant parent
  @Output() notifLike: EventEmitter<Event> = new EventEmitter();
  @Output() notifBuy: EventEmitter<Event> = new EventEmitter();

  constructor(private route: Router) {}
  likeEvent(e: Event) {
    this.notifLike.emit(e);
  }

  buyEvent(e: Event) {
    this.notifBuy.emit(e);
  }

  dateExpire(event: Event) {
    return new Date(event.date) < new Date();
  }

  participate(id: number, prix: number) {
    this.route.navigate(['/events/participate', id, prix]);
  }
<<<<<<< HEAD
=======
=======
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  constructor(private router: Router) {}

  @Input() event!: Event; 
  @Output() notiflike = new EventEmitter<Event>();
  @Output() notifbuy = new EventEmitter<Event>();

  incrementLikecard() {
    this.notiflike.emit(this.event);
  }

  bytecketcard() {
    this.notifbuy.emit(this.event);
  }
  participate() {
    this.router.navigate(['/events/participate', this.event.id, this.event.prix]);
  }
 
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
}
