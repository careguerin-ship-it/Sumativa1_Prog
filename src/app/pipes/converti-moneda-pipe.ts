import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'convertiMoneda',
  standalone:false
})
export class ConvertiMonedaPipe implements PipeTransform {

   transform(value: number, tasaCambio: number=950): string {
    const precioConvertido = value * tasaCambio;
    return `$${precioConvertido.toFixed(0)} CLP`;; // Redondea a 0 decimales

}
}
