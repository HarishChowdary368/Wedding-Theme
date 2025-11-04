import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class EncryptionService {
  private secretKey = 'MySecretKey123'; // use your own secure key

  encrypt(value: string): string {
    const encrypted = CryptoJS.AES.encrypt(value, this.secretKey).toString();
    return encodeURIComponent(encrypted); // ✅ URL-safe
  }

  decrypt(textToDecrypt: string): string | null {
    try {
      const bytes = CryptoJS.AES.decrypt(decodeURIComponent(textToDecrypt), this.secretKey);
      return bytes.toString(CryptoJS.enc.Utf8) || null;
    } catch (e) {
      console.error('Decryption error:', e);
      return null;
    }
  }
}
