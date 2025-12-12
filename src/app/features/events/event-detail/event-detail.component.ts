import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Event } from '../models/event';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css']
})
export class EventDetailComponent implements OnInit {
  eventId!: number;
  event!: Event | undefined;
  events: Event[] = [
    { id: 1, titre: 'Concert de Jazz', description: 'Un super concert de jazz à Paris.', date: new Date('2025-12-01'), lieu: 'Paris', prix: 50, organisateurId: 1, imageUrl: 'images/banner.png', nbplaces: 100, nbrLike: 0 },
    { id: 2, titre: 'Exposition d’art', description: 'Découvrez les œuvres modernes.', date: new Date('2025-12-20'), lieu: 'Lyon', prix: 20, organisateurId: 2, imageUrl: 'images/banner.png', nbplaces: 50, nbrLike: 0 }
  ];
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    
    this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.events.find(e => e.id === this.eventId);
  }
}
