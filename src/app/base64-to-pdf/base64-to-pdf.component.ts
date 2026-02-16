import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';

@Component({
  selector: 'app-base64-to-pdf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './base64-to-pdf.component.html',
  styleUrls: ['./base64-to-pdf.component.css']
})
export class Base64ToPdfComponent implements OnInit {
  base64Data: string = '';  // El base64 ingresado por el usuario
  pdfDoc: any = null;       // Documento PDF generado
  pageNum: number = 1;      // Página actual

  constructor() { }

  ngOnInit(): void {
    (pdfjsLib as any).GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js';
  }

  // Función para cargar el PDF desde el base64
  loadPdf() {
    if (!this.base64Data) {
      alert("Por favor, ingrese un base64 válido.");
      return;
    }

    const binaryData = atob(this.base64Data);
    const arrayBuffer = new ArrayBuffer(binaryData.length);
    const uintArray = new Uint8Array(arrayBuffer);

    for (let i = 0; i < binaryData.length; i++) {
      uintArray[i] = binaryData.charCodeAt(i);
    }

    const pdfData = new Uint8Array(arrayBuffer);
    pdfjsLib.getDocument(pdfData).promise.then(pdfDoc_ => {
      this.pdfDoc = pdfDoc_;
      this.renderPage();
    }).catch((error: any) => {
      alert("Error al cargar el PDF: " + error.message);
    });
  }

  // Función para renderizar la página del PDF
  renderPage() {
    this.pdfDoc.getPage(this.pageNum).then((page: any) => {
      const canvas = document.getElementById('pdfCanvas') as HTMLCanvasElement;
      const context = canvas.getContext('2d');
      const viewport = page.getViewport({ scale: 1 });
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      page.render({
        canvasContext: context,
        viewport: viewport
      });
    });
  }

  // Navegar a la siguiente página
  nextPage() {
    if (this.pageNum < this.pdfDoc.numPages) {
      this.pageNum++;
      this.renderPage();
    }
  }

  // Navegar a la página anterior
  prevPage() {
    if (this.pageNum > 1) {
      this.pageNum--;
      this.renderPage();
    }
  }

  // Función para imprimir el PDF
  print() {
    window.print();
  }

  // Función para descargar el PDF
  downloadPdf() {
    if (!this.pdfDoc) {
      alert("No hay PDF cargado.");
      return;
    }

    this.pdfDoc.getPage(1).then((page: any) => {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      const viewport = page.getViewport({ scale: 1 });

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      page.render({
        canvasContext: context,
        viewport: viewport
      }).promise.then(() => {
        const pdfUrl = canvas.toDataURL('application/pdf');
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = 'document.pdf';
        link.click();
      });
    });
  }

  downloadPdfInIframe() {
    if (!this.base64Data) {
      alert("No se ha cargado ningún base64.");
      return;
    }
  
    // Convertir el Base64 a un Blob
    const binaryData = atob(this.base64Data);
    const arrayBuffer = new ArrayBuffer(binaryData.length);
    const uintArray = new Uint8Array(arrayBuffer);
  
    for (let i = 0; i < binaryData.length; i++) {
      uintArray[i] = binaryData.charCodeAt(i);
    }
  
    const pdfBlob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const pdfUrl = URL.createObjectURL(pdfBlob);
  
    // Crear un iframe y asignar la URL
    const iframe = document.getElementById('pdfIframe') as HTMLIFrameElement;
    iframe.src = pdfUrl;
  }
  
}
