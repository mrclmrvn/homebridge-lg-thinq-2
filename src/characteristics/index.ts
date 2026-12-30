import type {
  API,
  Characteristic as CharacteristicType,
  WithUUID,
} from 'homebridge';

import TotalConsumption from './TotalConsumption.js';

export default function characteristic(
  hap: Pick<API['hap'], 'Characteristic' | 'Formats' | 'Perms'>,
): Record<
  | 'TotalConsumption',
  WithUUID<new () => CharacteristicType>
> {

  return {
    TotalConsumption: TotalConsumption(hap),
  };
}
