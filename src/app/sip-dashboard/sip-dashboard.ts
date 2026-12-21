import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type Status = 'danger' | 'warning' | 'success';

interface Employee {
  readonly id: number;
  readonly name: string;
  readonly role: string;
  readonly salary: number;
}

const WARNING_FROM = 0.5;
const SUCCESS_FROM = 0.8;

@Component({
  imports: [CommonModule],
  selector: 'app-sip-dashboard',
  styleUrl: './sip-dashboard.css',
  templateUrl: './sip-dashboard.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class SipDashboard {
  readonly sales = signal(70_000);
  readonly target = signal(100_000);
  readonly isActive = signal(false);

  readonly employees = signal<readonly Employee[]>([
    { id: 1, name: 'John Smith', role: 'Manager', salary: 85_000 },
    { id: 2, name: 'Sarah Johnson', role: 'Developer', salary: 75_000 },
    { id: 3, name: 'Mike Davis', role: 'Designer', salary: 65_000 },
  ]);

  readonly achievement = computed(() => {
    const target = this.target();
    return target > 0 ? this.sales() / target : 0;
  });

  readonly achievementStatus = computed<Status>(() => {
    const value = this.achievement();
    if (value >= SUCCESS_FROM) return 'success';
    if (value >= WARNING_FROM) return 'warning';
    return 'danger';
  });

  readonly salesStatus = computed<Status>(() =>
    this.sales() >= this.target() ? 'success' : 'danger',
  );

  readonly progressWidth = computed(() => Math.min(this.achievement(), 1) * 100);

  readonly achievementPercent = computed(() => Math.round(this.achievement() * 100));
}