import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bookmark',
  templateUrl: './bookmark.page.html',
  styleUrls: ['./bookmark.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class BookmarkPage {

  bookmark: any[] = [];

  ionViewWillEnter() {
    this.loadBookmark();
  }

  loadBookmark() {
    this.bookmark = JSON.parse(localStorage.getItem('bookmark') || '[]');
  }

  hapusBookmark(index: number) {
    this.bookmark.splice(index, 1);
    localStorage.setItem('bookmark', JSON.stringify(this.bookmark));
  }
}