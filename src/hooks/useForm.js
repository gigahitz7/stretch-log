import { useState } from 'react';
import { toMessage } from '../lib/errors.js';

/** 입력값, 필드 오류, 제출 중, 제출 실패를 관리한다. 어떤 폼인지는 모른다. */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function setValue(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const found = validate(values);
    setErrors(found);
    setSubmitError('');
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid)?.focus?.();
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(toMessage(error)); // 입력값은 그대로 두어 바로 다시 보낼 수 있다
    } finally {
      setSubmitting(false);
    }
  }

  return { values, errors, submitting, submitError, setValue, handleSubmit };
}
