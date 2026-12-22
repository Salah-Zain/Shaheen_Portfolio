import { socials } from '@/lib/content';
import Icon from './Icon';

export default function Connect() {
  return (
    <section className="band contact" id="connect">
      <div className="wrap">
        <div className="kick" style={{ justifyContent: 'center' }}>Let&apos;s talk</div>
        <h2 className="sr">Let every voice be heard.</h2>
        <span className="serif">Speech therapists, young people who stammer, parents, event hosts, partners and investors. I&apos;d love to hear from you.</span>
        <ul className="social">
          {socials.map((s) => (
            <li key={s.url}>
              <a className="mag" href={s.url} target="_blank" rel="noopener noreferrer">
                <span className="sico"><Icon name={s.icon} /></span>
                <span className="stxt"><small>{s.name}</small><b>{s.handle}</b></span>
                <span className="sgo"><Icon name="arrow" size={20} /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
