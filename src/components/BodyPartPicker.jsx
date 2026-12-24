import { BODY_PARTS } from '../lib/bodyParts.js';

/** 부위 하나를 고르는 라디오 묶음. allLabel을 주면 '전체' 선택지가 생긴다. */
export default function BodyPartPicker({ legend, name, value, onChange, allLabel, error }) {
  const options = allLabel ? [{ value: '', label: allLabel }, ...BODY_PARTS] : BODY_PARTS;
  return (
    <fieldset className="picker">
      <legend>{legend}</legend>
      <div className="picker__options">
        {options.map((option) => (
          <label key={option.value} className="chip">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="field__error">{error}</p>}
    </fieldset>
  );
}
