import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StateService } from './state.service';
import { TranslatePipe } from './translate.pipe';

@Component({
  standalone: true,
  selector: 'form-comp',
  imports: [TranslatePipe],
  template: `
  <div>
    <button class="btn" (click)="back()">{{'BACK' | translate}}</button>
    <h3>{{isEdit? 'Editar' : 'Crear'}} registro</h3>
    <form (submit)="save($event)">
      <div>
        <label>{{'NAME' | translate}}</label><br/>
        <input [(ngModel)]="model.name" name="n" required />
      </div>
      <div>
        <label>{{'EMAIL' | translate}}</label><br/>
        <input [(ngModel)]="model.email" name="e" required />
      </div>
      <div>
        <label>{{'PHONE' | translate}} (10 dígitos)</label><br/>
        <input [(ngModel)]="model.phone" name="p" required />
      </div>
      <div style="color:red" *ngIf="error">{{error}}</div>
      <button class="btn" type="submit">{{'SAVE' | translate}}</button>
    </form>
  </div>
  `
})
export class FormComponent implements OnInit{
  model:any = { name:'', email:'', phone:'' };
  isEdit=false;
  error='';
  constructor(private state:StateService, private router:Router){
    const s = history.state;
    if(s && s.id) this.isEdit = true;
  }
  ngOnInit(){
    if(this.isEdit){
      const id = history.state.id;
      const found = this.state.getById(id);
      if(found) this.model = {...found};
    }
  }
  save(e:Event){
    e.preventDefault();
    if(!/^[0-9]{10}$/.test(this.model.phone || '')){ this.error = 'Teléfono debe tener 10 dígitos'; return; }
    if(this.isEdit){
      this.state.update(this.model);
    } else {
      this.model.id = Date.now();
      this.state.add(this.model);
    }
    this.router.navigate(['/dashboard']);
  }
  back(){ this.router.navigate(['/dashboard']); }
}
