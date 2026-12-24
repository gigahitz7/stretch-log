import StretchCard from './StretchCard.jsx';

export default function StretchList({ stretches }) {
  return (
    <ul className="card-list">
      {stretches.map((stretch) => (
        <StretchCard key={stretch.id} stretch={stretch} />
      ))}
    </ul>
  );
}
