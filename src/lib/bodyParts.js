export const BODY_PARTS = [
  { value: 'neck', label: '목' },
  { value: 'shoulder', label: '어깨' },
  { value: 'back', label: '등·허리' },
  { value: 'wrist', label: '손목' },
  { value: 'hip', label: '골반' },
  { value: 'leg', label: '다리' },
];

export function bodyPartLabel(value) {
  return BODY_PARTS.find((part) => part.value === value)?.label ?? value;
}
