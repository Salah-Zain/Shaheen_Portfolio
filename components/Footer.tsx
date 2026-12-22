import { credit, person } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="foot">
      <span>{person.fullName}, {person.title}</span>
      <span>ZLAQA AI is a brand of SLAQ AI Lab Private Limited</span>
      <span className="credit">{credit.text}</span>
    </footer>
  );
}
