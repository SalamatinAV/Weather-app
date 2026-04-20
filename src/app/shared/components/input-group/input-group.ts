import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputGroupModule } from 'primeng/inputgroup';
import { MenuModule } from 'primeng/menu';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';

@Component({
  selector: 'app-input-group',
  imports: [InputGroupModule, InputGroupAddonModule, ButtonModule, MenuModule, InputTextModule],
  templateUrl: './input-group.html',
  styleUrl: './input-group.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputGroup implements AfterViewInit {
  public readonly loading = input<boolean>(false);
  public readonly search = output<string>();
  public readonly clear = output<string>();
  public readonly input = signal<string>('');

  private inputRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  ngAfterViewInit(): void {
    this.inputRef()?.nativeElement.focus();
  }

  public onSearch(ev: Event) {
    ev.preventDefault();
    this.search.emit(this.input());
  }

  public onClear(): void {
    this.input.set('');
    this.clear.emit(this.input());
  }
}
