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
    <a className="skip" href="#well-wishers">Skip introduction</a>
    <Experience />
    <SectionNav />
    <main>
      <Hero />
      <Gallery people />
      <Story />
      <Roles />
      <Ventures />
      <Numbers />
      <Journey />

      <Credits />
      <Quotes />
      <Gallery />
      <Connect />
    </main>
    <Footer />
  </>;
}
