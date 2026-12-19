import Header from '@/components/Header';
import Walk from '@/components/Walk';
import Visit from '@/components/Visit';
import Menu from '@/components/Menu';
import Reserve from '@/components/Reserve';
import Rewards from '@/components/Rewards';
import Intro from '@/components/Intro';
import PhotoWheel from '@/components/PhotoWheel';
import Identity from '@/components/Identity';
import Tabs from '@/components/Tabs';
import SwRegister from '@/components/SwRegister';
export default function Page() {
  return (<>
    <Intro />
    <div className="ambient" aria-hidden="true" />
    <Header /><Walk />
    <main><Visit /><PhotoWheel /><Menu /><Reserve /><Rewards /></main>
    <Identity />
    <footer><div className="wrap">
      <span>Coffee Gus·To DLSU-D · Congressional Road, Fatima 1, Dasmariñas</span>
      <span>A proposal for the owner to review. Not the live shop page. Rewards numbers are samples. No prices shown.</span>
    </div><div className="ghost" aria-hidden="true">Coffee Gus·To</div></footer>
    <Tabs /><SwRegister />
  </>);
}
