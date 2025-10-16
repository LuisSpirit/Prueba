import { Injectable } from '@angular/core';

@Injectable({providedIn:'root'})
export class LocalStorageService {
  private key = 'exam_records';
  load(){
    const raw = localStorage.getItem(this.key);
    return raw ? JSON.parse(raw) : null;
  }
  save(data:any){
    localStorage.setItem(this.key, JSON.stringify(data));
  }
}
