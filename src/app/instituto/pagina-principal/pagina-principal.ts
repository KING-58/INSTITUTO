import { Component } from '@angular/core';

@Component({
  selector: 'app-pagina-principal',
  templateUrl: './pagina-principal.html',
  styleUrls: ['./pagina-principal.css'],
  standalone: true  
})
export class PaginaPrincipalComponent {
  imageList: string[] = [
    'ENTRADA1.jpg',
    'ENTRADA2.jpg'
  ];

  currentImage = this.imageList[0];
  imageIndex = 0;

  constructor() {
    setInterval(() => {
      this.imageIndex = (this.imageIndex + 1) % this.imageList.length;
      this.currentImage = this.imageList[this.imageIndex];
    }, 3000);
  }

  alert(msg: string) {
    alert(msg);
  }
}
