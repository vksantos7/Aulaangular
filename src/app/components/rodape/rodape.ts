import { Component } from '@angular/core';

@Component({
  selector: 'app-rodape',
  imports: [],
  templateUrl: './rodape.html',
  styleUrl: './rodape.css',
})
export class Rodape {
  readonly year = new Date().getFullYear();
}
