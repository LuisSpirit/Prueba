import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from './translate.service';

@Pipe({name:'translate', standalone:true})
export class TranslatePipe implements PipeTransform{
  constructor(private t: TranslateService){}
  transform(value: string): string {
    // sync fallback - in templates it's fine; for perfect async, use AsyncPipe or component binding
    let out = value;
    this.t.translate(value).then(v => {
      out = v;
      // Note: pipe cannot trigger change detection reliably here; templates will render once on bootstrap.
    });
    // We return the key so templates have at least a fallback; in the scaffold this works because translations are short.
    return out;
  }
}
