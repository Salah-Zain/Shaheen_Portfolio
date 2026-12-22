import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import SectionNav from '@/components/SectionNav';
import Story from '@/components/Story';
import Journey from '@/components/Journey';
import Ventures from '@/components/Ventures';
import Gallery from '@/components/Gallery';
import Connect from '@/components/Connect';
import Footer from '@/components/Footer';
import Quotes from '@/components/Quotes';
import Numbers from '@/components/Numbers';
import Roles from '@/components/Roles';
import Credits from '@/components/Credits';

export default function Page() {
  return <>
    <a className="skip" href="#story">Skip introduction</a>
    <Experience />
    <SectionNav />
    <main>
      <Hero />
      <Story />
      <Roles />
      <Ventures />
      <Numbers />
      <Journey />

      <Credits />
      <Gallery people />
      <Quotes />
      <Gallery />
      <Connect />
    </main>
    <Footer />
  </>;
}
