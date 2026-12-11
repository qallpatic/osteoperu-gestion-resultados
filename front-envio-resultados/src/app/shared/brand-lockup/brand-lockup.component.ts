import { Component } from '@angular/core';

/**
 * Logo de marca del panel izquierdo de las vistas de autenticacion:
 * octogono + nombre + lema. El nombre es el recorte del logo original
 * (misma tipografia y proporcion); el lema usa Roboto Slab y se justifica
 * al ancho del nombre.
 *
 * Uso:
 *   <app-brand-lockup />
 */
@Component({
  selector: 'app-brand-lockup',
  templateUrl: './brand-lockup.component.html',
  styleUrl: './brand-lockup.component.css',
})
export class BrandLockupComponent {}
