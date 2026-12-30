import { describe, expect, jest, test } from '@jest/globals';
import type { API } from 'homebridge';
import TotalConsumption from './TotalConsumption.js';

describe('TotalConsumption', () => {
  test('uses the format and permissions supplied by Homebridge', () => {
    const construct = jest.fn();
    class FakeCharacteristic {
      constructor(...args: unknown[]) {
        construct(...args);
      }
    }

    const hap = {
      Characteristic: FakeCharacteristic,
      Formats: { FLOAT: 'float' },
      Perms: { PAIRED_READ: 'pr', NOTIFY: 'ev' },
    } as unknown as Pick<API['hap'], 'Characteristic' | 'Formats' | 'Perms'>;

    const CustomCharacteristic = TotalConsumption(hap);
    new CustomCharacteristic();

    expect(construct).toHaveBeenCalledWith(
      'Total Consumption',
      'E863F10C-079E-48FF-8F27-9C2605A29F52',
      expect.objectContaining({
        format: 'float',
        perms: ['pr', 'ev'],
      }),
    );
  });
});
