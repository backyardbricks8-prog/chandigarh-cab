import ColophonFooter from '@/components/ColophonFooter';
import DispatchExperience from '@/components/DispatchExperience';
import Masthead from '@/components/Masthead';
import MobileDispatchBar from '@/components/MobileDispatchBar';
import PassengerNotes from '@/components/PassengerNotes';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F2EB] text-[#18181B]">
      <Masthead />
      <main className="flex-1">
        <DispatchExperience />
        <PassengerNotes />
      </main>
      <ColophonFooter />
      <MobileDispatchBar />
    </div>
  );
}
