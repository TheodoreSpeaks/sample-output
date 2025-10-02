import type { Change } from '@shared/types/stampsEvents';
import { stampsApiClient } from './StampsApiClient';

export class StampsAutosaveService {
  private changeQueue: Change[] = [];
  private saveTimeout: ReturnType<typeof setTimeout> | null = null;
  private readonly DEBOUNCE_MS = 1000;

  queueChange(change: Change) {
    this.changeQueue.push(change);
    this.scheduleSave();
  }

  private scheduleSave() {
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }

    this.saveTimeout = setTimeout(() => {
      this.flush();
    }, this.DEBOUNCE_MS);
  }

  async flush() {
    if (this.changeQueue.length === 0) return;

    const changes = [...this.changeQueue];
    this.changeQueue = [];

    try {
      await stampsApiClient.saveStamps(changes);
    } catch (error) {
      console.error('Failed to save changes:', error);
      // Re-add changes to queue on failure
      this.changeQueue.unshift(...changes);
    }
  }

  destroy() {
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }
    this.flush();
  }
}