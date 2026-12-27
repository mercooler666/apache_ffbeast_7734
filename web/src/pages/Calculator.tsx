import { useState } from 'react';
import { Group, Row, Segmented } from '../ui';

const BOARDS = [
  { id: 'xdrive', label: 'XDrive', cost: 65 },
  { id: 'odesc', label: 'ODESC', cost: 85 },
  { id: 'odrive', label: 'ODrive', cost: 145 },
] as const;
const TORQUE = [
  { id: '10', label: '10 Нм' },
  { id: '15', label: '15 Нм' },
  { id: '22', label: '22+ Нм' },
] as const;
const KIND = [
  { id: 'flight', label: 'Джойстик / педали' },
  { id: 'wheel', label: 'Руль' },
] as const;

export function Calculator() {
  const [kind, setKind] = useState<'flight' | 'wheel'>('flight');
  const [torque, setTorque] = useState<'10' | '15' | '22'>('15');
  const [board, setBoard] = useState<'xdrive' | 'odesc' | 'odrive'>('xdrive');

  const flight = kind === 'flight';
  const parts: [string, number][] = [
    ['Плата контроллера', BOARDS.find((b) => b.id === board)!.cost],
    ['Мотор(ы)', torque === '22' ? 140 : torque === '15' ? (flight ? 35 : 20) : 25],
    ['Энкодеры', flight ? 55 : 30],
    ['Блок питания 24–36 В', 35],
    ['Металл, подшипники, крепёж', flight ? 90 : 45],
    ['Лицензия прошивки', flight ? 45 : 35],
  ];
  const total = parts.reduce((sum, [, cost]) => sum + cost, 0);

  return (
    <>
      <Segmented label="Устройство" value={kind} options={KIND} onChange={setKind} />
      <Segmented label="Момент" value={torque} options={TORQUE} onChange={setTorque} />
      <Segmented label="Плата" value={board} options={BOARDS} onChange={setBoard} />
      <Group title="Смета самостоятельной сборки" note="Цены ориентировочные.">
        {parts.map(([name, cost]) => <Row key={name} title={name} value={`$${cost}`} />)}
        <Row title={<strong>Итого</strong>} value={<strong>${total}</strong>} />
      </Group>
    </>
  );
}
