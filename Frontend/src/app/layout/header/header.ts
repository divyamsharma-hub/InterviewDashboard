import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  @Input() collapsed = false;
  @Input() showCreateButton = false;
  @Output() createClicked = new EventEmitter<void>();

  onCreateClick() {
    this.createClicked.emit();
  }

}
