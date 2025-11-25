import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Participation } from '../models/participation';

@Component({
  selector: 'app-participation-form',
  templateUrl: './participation-form.component.html',
  styleUrls: ['./participation-form.component.css']
})
export class ParticipationFormComponent {

  eventId!: number;
  eventPrice!: number;

  totalPrice: number | null = null;

  participations: Participation[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.eventId = Number(this.route.snapshot.paramMap.get("id"));
    this.eventPrice = Number(this.route.snapshot.paramMap.get("price"));
  }

  onPlacesChange(nb: string) {
    const n = Number(nb);
    if (n > 0) {
      this.totalPrice = n * this.eventPrice;
    } else {
      this.totalPrice = null;
    }
  }

  submit(form: any) {
    if (form.invalid) return;

    const p = new Participation(
      1,
      this.eventId,
      form.value.email,
      Number(form.value.nbPlaces),
      'pending'
    );

    this.participations.push(p);
    alert("Participation enregistrée !");
    form.reset();
  }
}
