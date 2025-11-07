import { Component } from '@angular/core';
import { KeyValuePipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-toolbox',
  imports: [KeyValuePipe, CommonModule],
  templateUrl: './toolbox.html',
  styleUrl: './toolbox.css'
})
export class Toolbox {

  animals = {
    "/bear.svg" : 1,
    "/fox.svg" : 0,
    "/fish.svg" : 0
  };

  ngOnInit(): void {}
}
