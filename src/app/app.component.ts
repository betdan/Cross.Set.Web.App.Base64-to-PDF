import { Component } from '@angular/core';
import { Base64ToPdfComponent } from './base64-to-pdf/base64-to-pdf.component';  // Asegúrate de importar el componente

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Base64ToPdfComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Cross.Set.Web.App.Base64-to-PDF';
}
