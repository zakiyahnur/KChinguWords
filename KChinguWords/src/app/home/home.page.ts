import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  dataKamus: any[] = [];
  hasil: any;
  input:string = '';
  sudahCari: boolean = false;

  history: string[] = [];
  showHistory: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get('assets/data/kamus.json')
      .subscribe((data: any) => {
        this.dataKamus = data;
      });
  }

  onInput() {
    this.sudahCari = false;

  if (!this.input || this.input.trim() === '') {
    this.input = ''; 
    this.hasil = null; 
    this.showHistory = true;
  } else {
    this.showHistory = false;
  }
  }

cariKata() {
  this.sudahCari = true;

  if (!this.input || this.input.trim() === '') {
    this.hasil = [];
    this.showHistory = true;
    return;
  }

  const keyword = this.input.trim().toLowerCase();

  this.hasil = this.dataKamus.filter(item => {

    if (!item.indo || !item.korea) return false;

    // HANDLE INDO
    let cocokIndo = false;
    if (Array.isArray(item.indo)) {
      cocokIndo = item.indo.some((kata: string) =>
        kata.toLowerCase().includes(keyword)
      );
    } else {
      cocokIndo = item.indo.toLowerCase().includes(keyword);
    }

    // HANDLE KOREA
    let cocokKorea = false;
    if (Array.isArray(item.korea)) {
      cocokKorea = item.korea.some((k: string) =>
        k.includes(this.input.trim())
      );
    } else {
      cocokKorea = item.korea.includes(this.input.trim());
    }

    return cocokIndo || cocokKorea;
  });

  this.showHistory = false;
  this.simpanHistory(keyword);
}

simpanHistory(input: string) {
    let history = JSON.parse(localStorage.getItem('history') || '[]') as string[]

    history = history.filter(
      (item:string) => item !== input);

    history.unshift(input);

    if (history.length > 10) {
      history.pop();
    }

    localStorage.setItem('history', JSON.stringify(history));
  }

  loadHistory() {
  this.history = JSON.parse(localStorage.getItem('history') || '[]');
}

onFocus() {
  this.loadHistory();
  this.showHistory = true;
}

pilihHistory(item: string) {
  this.input = item;
  this.showHistory = false;
  this.cariKata();
}

hapusHistoryItem(index: number) {
  this.history.splice(index, 1);
  localStorage.setItem('history', JSON.stringify(this.history));
}

hapusSemuaHistory() {
  this.history = [];
  localStorage.removeItem('history');
}

  simpanBookmark(kata: any) {
    let data = JSON.parse(localStorage.getItem('bookmark') || '[]');

    if (!data.find((item: any) => item.indo === kata.indo)) {
      data.push(kata);
    }

    localStorage.setItem('bookmark', JSON.stringify(data));
  }
}
