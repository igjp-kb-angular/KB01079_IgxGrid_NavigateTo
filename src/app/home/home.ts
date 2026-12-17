import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

const numberOfColumns = 20;

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  private readonly grid1 = viewChild.required<IgxGridComponent>('grid1');

  protected readonly pKey = 'col0';
  protected readonly columns = Array.from({ length: numberOfColumns }, (_, i) => `col${i}`);
  protected readonly localData = signal(
    Array.from({ length: 70 }, (_, i) => {
      const item: Record<string, string | number> = { col0: i + 30 };
      for (let j = 1; j < numberOfColumns; j++) {
        item[`col${j}`] = 'text';
      }
      return item;
    }),
  );

  protected goTop() {
    // 先頭行へ移動
    this.grid1().navigateTo(0);
  }

  protected goBottom() {
    // 最終行へ移動
    const grid = this.grid1();
    grid.navigateTo(grid.dataLength - 1);
  }
}
