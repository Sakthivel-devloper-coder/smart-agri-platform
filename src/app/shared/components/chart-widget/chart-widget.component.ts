import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Chart, ChartConfiguration } from 'chart.js/auto';

@Component({
  selector: 'app-chart-widget',
  templateUrl: './chart-widget.component.html',
  styleUrls: ['./chart-widget.component.scss']
})
export class ChartWidgetComponent implements OnInit {
  @Input() title: string = '';
  @Input() chartType: 'line' | 'bar' | 'pie' | 'doughnut' = 'line';
  @Input() data: any;
  @Input() options: any;
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  chart?: Chart;

  ngOnInit() {
    setTimeout(() => this.createChart(), 100);
  }

  createChart() {
    if (this.chartCanvas && this.data) {
      const config: ChartConfiguration = {
        type: this.chartType,
        data: this.data,
        options: this.options || {
          responsive: true,
          maintainAspectRatio: false
        }
      };
      this.chart = new Chart(this.chartCanvas.nativeElement, config);
    }
  }
}
