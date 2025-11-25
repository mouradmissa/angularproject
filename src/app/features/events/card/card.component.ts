import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Event } from '../models/event';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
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
 
}
