import { Injectable } from '@angular/core';

@Injectable({providedIn:'root'})
export class TranslateService {
  private lang = (localStorage.getItem('lang') || 'es');
  private cache: any = {};

  async translate(key: string){
    const data = await this.loadLang(this.lang);
    return data[key] || key;
  }

  get currentLang(){ return this.lang; }
  setLang(l:string){ this.lang = l; localStorage.setItem('lang', l); }

  private async loadLang(lang:string){
    if(this.cache[lang]) return this.cache[lang];
    const res = await fetch(`/assets/i18n/${lang}.json`);
    const json = await res.json();
    this.cache[lang] = json;
    return json;
  }
}
