import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { TranslatePipe } from './translate.pipe';

@Component({
  standalone: true,
  selector: 'login',
  imports: [TranslatePipe],
  template: `
  <div>
    <h2>{{'LOGIN' | translate}}</h2>
    <form (submit)="onLogin($event)">
      <input placeholder="{{'USERNAME' | translate}}" [(ngModel)]="username" name="u" required />
      <input placeholder="{{'PASSWORD' | translate}}" [(ngModel)]="password" name="p" type="password" required />
      <button class="btn" type="submit">{{'ENTRAR' | translate}}</button>
    </form>
    <div *ngIf="error" style="color:red">{{error}}</div>
  </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  constructor(private auth: AuthService, private router: Router){}
  async onLogin(e:Event){
    e.preventDefault();
    try{
      await this.auth.login(this.username, this.password);
      this.router.navigate(['/dashboard']);
    }catch(err:any){
      this.error = err.message || 'Error';
    }
  }
}
