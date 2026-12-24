import { useForm } from '../hooks/useForm.js';
import { bodyPartLabel } from '../lib/bodyParts.js';
import { LIMITS, validateStretch } from '../lib/validate.js';
import BodyMap from './BodyMap.jsx';
import BodyPartPicker from './BodyPartPicker.jsx';
import Button from './Button.jsx';
import Field from './Field.jsx';
import FormError from './FormError.jsx';

const EMPTY = { title: '', body_part: '', minutes: '3', content: '' };

/** 등록과 수정이 함께 쓴다. initial이 있으면 수정. 저장 방법은 onSubmit을 준 페이지가 정한다. */
export default function StretchForm({ initial = EMPTY, submitLabel, cancelTo, onSubmit }) {
  const form = useForm({
    initialValues: {
      title: initial.title,
      body_part: initial.body_part,
      minutes: String(initial.minutes),
      content: initial.content,
    },
    validate: validateStretch,
    onSubmit: (values) =>
      onSubmit({
        title: values.title.trim(),
        body_part: values.body_part,
        minutes: Number(values.minutes),
        content: values.content.trim(),
      }),
  });
  const { values, errors, submitting, submitError, setValue, handleSubmit } = form;

  return (
    <div className="form-layout">
      <form onSubmit={handleSubmit} noValidate className="form">
        <FormError message={submitError} />
        <Field
          label="제목"
          name="title"
          value={values.title}
          onChange={(value) => setValue('title', value)}
          error={errors.title}
          placeholder="모니터 앞 목 옆선 늘리기"
        />
        <BodyPartPicker
          legend="부위"
          name="body_part"
          value={values.body_part}
          onChange={(value) => setValue('body_part', value)}
          error={errors.body_part}
        />
        <Field
          label="시간(분)"
          name="minutes"
          inputMode="numeric"
          value={values.minutes}
          onChange={(value) => setValue('minutes', value)}
          error={errors.minutes}
        />
        <Field
          label="동작 순서"
          name="content"
          multiline
          rows={6}
          value={values.content}
          onChange={(value) => setValue('content', value)}
          error={errors.content}
          hint={`한 줄에 한 동작씩 적으면 순서대로 번호가 붙습니다. (${values.content.trim().length}/${LIMITS.content}자)`}
        />
        <div className="actions">
          <Button type="submit" busy={submitting} busyText="저장하는 중…">
            {submitLabel}
          </Button>
          <Button to={cancelTo} variant="quiet">
            취소
          </Button>
        </div>
      </form>

      <aside className="preview" aria-label="미리보기">
        <BodyMap selected={values.body_part} />
        <p className="preview__title">{values.title.trim() || '제목을 입력하면 여기에 보여요'}</p>
        <p>
          {values.body_part ? bodyPartLabel(values.body_part) : '부위 미선택'}, {values.minutes || '0'}분
        </p>
      </aside>
    </div>
  );
}
