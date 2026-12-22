import MotionEngine from '@/components/MotionEngine';
import Orb from '@/components/Orb';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Story from '@/components/Story';
import Roles from '@/components/Roles';
import Numbers from '@/components/Numbers';
import Journey from '@/components/Journey';
import Ventures from '@/components/Ventures';
import Quotes from '@/components/Quotes';
import Gallery from '@/components/Gallery';
import Connect from '@/components/Connect';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';
import { marqueeA, marqueeB, stages, recognition } from '@/lib/content';

export default function Page() {
  return (
    <>
      <div className="curtain" aria-hidden="true"><span>Let every voice be heard.<i /></span></div>
      <Orb />
      <div className="grain" aria-hidden="true" />
      <MotionEngine />
      <main>
        <Hero />
        <Marquee items={marqueeA} dir={1} variant="lime" />
        <Marquee items={marqueeB} dir={-1} variant="outline" />
        <Story />
        <Roles />
        <Numbers />
        <Journey />
        <Ventures />
        <section className="band tight" aria-label="On stage and recognition" style={{ background: 'var(--f9)' }}>
          <div className="wrap"><div className="kick">On stage at</div></div>
        </section>
        <Marquee items={stages} dir={1} variant="dark" />
        <Marquee items={recognition} dir={-1} variant="lime" />
        <Quotes />
        <Gallery />
        <Connect />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
