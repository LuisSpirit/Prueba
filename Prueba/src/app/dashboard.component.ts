import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { StateService } from './state.service';
import { AuthService } from './auth.service';
import { TranslatePipe } from './translate.pipe';
import { CapitalizePipe } from './capitalize.pipe';

@Component({
  standalone: true,
  selector: 'dashboard',
  imports: [TranslatePipe, CapitalizePipe],
  template: `
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h2>Registros ({{count}})</h2>
      <div>
        <button class="btn" (click)="create()">{{'NEW' | translate}}</button>
        <button class="btn" (click)="logout()">{{'LOGOUT' | translate}}</button>
      </div>
    </div>

    <input placeholder="Filtrar por nombre" [(ngModel)]="filter" (input)="applyFilter()" />

    <div *ngFor="let r of records">
      <div [style.border]="'1px solid #ddd'" style="padding:8px;margin:6px;display:flex;justify-content:space-between">
        <div>
          <strong>{{r.name | capitalize}}</strong> <br/>
          <small>{{r.email}}</small>
        </div>
        <div>
          <button class="btn" (click)="view(r.id)">{{'DETAIL' | translate}}</button>
          <button class="btn" (click)="toggleHighlight(r.id)">{{ isHighlighted(r.id) ? ('REMOVE_HIGHLIGHT' | translate) : ('HIGHLIGHT' | translate) }}</button>
          <button class="btn" *ngIf="auth.isManager()" (click)="edit(r.id)">Editar</button>
          <button class="btn" *ngIf="auth.isManager()" (click)="delete(r.id)">Eliminar</button>
        </div>
      </div>
    </div>
  </div>
  `
})
export class DashboardComponent implements OnInit{
  records:any[] = [];
  all:any[] = [];
  filter = '';
  count = 0;

  constructor(private api:ApiService, private state:StateService, private router:Router, public auth:AuthService){
    this.auth.restoreFromStorage();
  }

  async ngOnInit(){
    const existing = this.state.records();
    if(existing && existing.length){
      this.records = existing; this.all = existing; this.count = this.state.count();
      return;
    }
    const data = await this.api.fetchUsers();
    const mapped = data.map((u:any)=>({ id:u.id, name:u.name, email:u.email, phone:u.phone }));
    this.state.loadInitial(mapped);
    this.records = mapped; this.all = mapped; this.count = this.state.count();
  }

  applyFilter(){ const q = this.filter.toLowerCase(); this.records = this.all.filter(r => r.name.toLowerCase().includes(q) || (r.email||'').toLowerCase().includes(q)); }

  create(){ this.router.navigate(['/create']); }
  view(id:number){ this.router.navigate(['/detail', id]); }
  edit(id:number){ this.router.navigate(['/create'], { state: { id } }); }

  delete(id:number){ if(!confirm('Eliminar?')) return; this.state.remove(id); this.records = this.records.filter(r=>r.id!==id); this.all = this.all.filter(r=>r.id!==id); this.count = this.state.count(); }

  toggleHighlight(id:number){
    const highlights = JSON.parse(localStorage.getItem('exam_highlights') || '[]');
    const idx = highlights.indexOf(id);
    if(idx>=0) highlights.splice(idx,1); else highlights.push(id);
    localStorage.setItem('exam_highlights', JSON.stringify(highlights));
  }
  isHighlighted(id:number){
    const highlights = JSON.parse(localStorage.getItem('exam_highlights') || '[]');
    return highlights.includes(id);
  }

  logout(){ this.auth.logout(); this.router.navigate(['']); }
}
