import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StateService } from './state.service';
import { TranslatePipe } from './translate.pipe';

@Component({
  standalone: true,
  selector: 'detail',
  imports: [TranslatePipe],
  template: `
  <div>
    <button class="btn" (click)="back()">{{'BACK' | translate}}</button>
    <h3>{{'DETAIL' | translate}}</h3>
    <div *ngIf="record">
      <p><strong>{{'NAME' | translate}}:</strong> {{record.name}}</p>
      <p><strong>{{'EMAIL' | translate}}:</strong> {{record.email}}</p>
      <p><strong>{{'PHONE' | translate}}:</strong> {{record.phone}}</p>
    </div>
  </div>
  `
})
export class DetailComponent implements OnInit{
  record:any;
  id:number;
  constructor(private route:ActivatedRoute, private state:StateService, private router:Router){
    const idStr = this.route.snapshot.paramMap.get('id') || '';
    this.id = parseInt(idStr,10);
  }
  ngOnInit(){ this.record = this.state.getById(this.id); }
  back(){ this.router.navigate(['/dashboard']); }
}
