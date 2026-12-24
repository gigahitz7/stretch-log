import { useId } from 'react';

/** 라벨, 입력칸, 오류 메시지를 한 묶음으로 연결한다. multiline이면 textarea. */
export default function Field({ label, error, hint, multiline = false, onChange, ...inputProps }) {
  const id = useId();
  const Input = multiline ? 'textarea' : 'input';
  const note = error ?? hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={note ? `${id}-note` : undefined}
        onChange={(event) => onChange(event.target.value)}
        {...inputProps}
      />
      {note && (
        <p id={`${id}-note`} className={error ? 'field__error' : 'field__hint'}>
          {note}
        </p>
      )}
    </div>
  );
}
