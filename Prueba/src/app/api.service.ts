import { Injectable } from '@angular/core';

@Injectable({providedIn:'root'})
export class ApiService{
  async fetchUsers(){
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();
    return data;
  }
}
