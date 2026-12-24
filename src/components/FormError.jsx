/** 요청 실패를 폼 위에 알린다. 메시지가 없으면 아무것도 그리지 않는다. */
export default function FormError({ message }) {
  if (!message) return null;
  return (
    <p className="form-error" role="alert">
      {message}
    </p>
  );
}
