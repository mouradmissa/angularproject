import { Component } from '@angular/core';
<<<<<<< HEAD
=======
<<<<<<< HEAD
import { CardComponent } from '../../layout/card/card.component';
import { DataService } from '../../shared/services/data.service';
import { Event } from '../../models/event';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardComponent], // <- import direct du composant standalone
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  topEvents: Event[] = [];

  constructor(private data: DataService) {}

  ngOnInit() {
    this.data.getAllEventsFromBacked().subscribe((res) => {
      // Trier les événements par nbLikes et récupérer les 3 premiers
      this.topEvents = res.sort((a, b) => b.nbLikes - a.nbLikes).slice(0, 3);
    });
  }

  handleLike(event: Event) {
    event.nbLikes++;
  }

  handleBuy(event: Event) {
    event.nbPlaces--;
  }
=======
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

<<<<<<< HEAD

=======
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
}
