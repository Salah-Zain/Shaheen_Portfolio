import { whatsapp } from '@/lib/content';
import Icon from './Icon';

export default function WhatsAppFab() {
  return (
    <a className="fab mag" href={whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp, ${whatsapp.number}`}>
      <Icon name="whatsapp" size={26} />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
