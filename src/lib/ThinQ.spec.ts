import { describe, expect, jest, test } from '@jest/globals';
import type { PlatformConfig } from 'homebridge';
import Path from 'path';
import type { LGThinQHomebridgePlatform } from '../platform.js';
import { createNoopLogger } from './noopLogger.js';
import Persist from './Persist.js';
import { ThinQ } from './ThinQ.js';

jest.mock('./Persist.js');

describe('ThinQ storage', () => {
  test('keeps using the previous device cache directory after the package rename', () => {
    const storagePath = Path.resolve('homebridge-storage');
    const platform = {
      api: { user: { storagePath: () => storagePath } },
    } as unknown as LGThinQHomebridgePlatform;
    const config: PlatformConfig = { platform: 'LGThinQ' };

    new ThinQ(platform, config, createNoopLogger());

    expect(Persist).toHaveBeenCalledWith(Path.join(storagePath, 'homebridge-lg-thinq-2', 'persist', 'devices'));
  });
});
