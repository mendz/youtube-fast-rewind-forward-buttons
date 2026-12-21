import { vi } from 'vitest';
import { chrome } from './src/__utils__/chrome-mock';

vi.stubGlobal('chrome', chrome);
