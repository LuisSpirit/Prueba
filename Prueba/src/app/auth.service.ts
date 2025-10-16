import { Injectable } from '@angular/core';

export interface User { id:number; name:string; username:string; email:string; password:string; role:string }

@Injectable({providedIn:'root'})
export class AuthService {
  currentUser: User | null = null;
  usersKey = 'exam_users';

  constructor(){}

  async loadUsers(): Promise<User[]>{
    const res = await fetch('/assets/data/users.json');
    const data = await res.json();
    return data;
  }

  async login(username: string, password: string){
    const users = await this.loadUsers();
    const found = users.find((u:any) => (u.username===username || u.email===username) && u.password===password);
    if(found){ this.currentUser = found; localStorage.setItem('exam_current_user', JSON.stringify(found)); return found; }
    throw new Error('Credenciales inválidas');
  }

  logout(){ this.currentUser = null; localStorage.removeItem('exam_current_user'); }

  restoreFromStorage(){
    const raw = localStorage.getItem('exam_current_user');
    if(raw) this.currentUser = JSON.parse(raw);
  }

  isManager(){ return this.currentUser?.role==='manager'; }
  isCoordinator(){ return this.currentUser?.role==='coordinator'; }
}
