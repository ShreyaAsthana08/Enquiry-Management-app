import { Injectable } from '@angular/core';

const STORAGE_KEY = 'enquiryUser';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  login(email: string) {
    localStorage.setItem(STORAGE_KEY, email);
  }

  logout() {
    localStorage.removeItem(STORAGE_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(STORAGE_KEY);
  }

  getUser(): string | null {
    return localStorage.getItem(STORAGE_KEY);
  }
}
