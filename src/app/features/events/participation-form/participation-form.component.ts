<<<<<<< HEAD
import { Component, numberAttribute } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
=======
<<<<<<< HEAD
import { Component, numberAttribute } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
=======
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Participation } from '../models/participation';
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5

@Component({
  selector: 'app-participation-form',
  templateUrl: './participation-form.component.html',
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  styleUrl: './participation-form.component.css',
})
export class ParticipationFormComponent {
  id!: number;
  price!: number;
  totalPrice: number | undefined;

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit() {
    console.log(this.activatedRoute);
    // this.id=this.activatedRoute.params.subscribe()
    this.id = this.activatedRoute.snapshot.params['id'];
    this.price = Number(this.activatedRoute.snapshot.params['prix']);
  }

  calculTotalPrice(nbplace: string) {
    const nbP = Number(nbplace);
    console.log(nbP);
    if (nbP > 0) {
      this.totalPrice = nbP * this.price;
      console.log(this.totalPrice);
    } 
<<<<<<< HEAD
=======
=======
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
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  }
}
