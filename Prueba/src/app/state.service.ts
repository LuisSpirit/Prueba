import { Injectable, signal, computed, effect } from '@angular/core';

export interface Record { id:number; name:string; email:string; phone:string; }

@Injectable({providedIn:'root'})
export class StateService {
  // signal holding array of records
  private _records = signal<Record[]>([]);
  records = this._records.asReadonly();

  // computed value based on records length
  count = computed(() => this._records().length);

  constructor(){
    // restore from localStorage
    const raw = localStorage.getItem('exam_records');
    if(raw) this._records.set(JSON.parse(raw));
    // persist whenever records change
    effect(() => {
      const val = this._records();
      localStorage.setItem('exam_records', JSON.stringify(val));
    });
  }

  loadInitial(data: Record[]){
    this._records.set(data);
  }

  add(r: Record){
    this._records.update(arr => [r, ...arr]);
  }

  update(updated: Record){
    this._records.update(arr => arr.map(x => x.id === updated.id ? updated : x));
  }

  remove(id:number){
    this._records.update(arr => arr.filter(x => x.id !== id));
  }

  getById(id:number){ return this._records().find(x => x.id === id); }
}
