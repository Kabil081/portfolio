import ProfileCard from "@/components/ProfileCard";
import Image from "../components/Profile_Image.jpg";
import { BackgroundLines } from "@/components/ui/background-lines";
import { EncryptedText } from "@/components/ui/encrypted-text";

const Home = () => {
  return (
    <BackgroundLines className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black text-white">
      <div className="mt-10 text-center z-20">
        <EncryptedText
          text="Hi, I'm Kabil —  Full Stack Developer"
          className="text-3xl md:text-4xl font-semibold"
        />
      </div>
      <section className="relative flex justify-center items-center h-[80vh] w-full z-10">
        <ProfileCard
          name="Kabil R S"
          title="Full Stack Developer"
          handle="kabilit"
          status="Online"
          contactText="Contact Me"
          avatarUrl={Image}
          showUserInfo={true}
          enableTilt={true}
          enableMobileTilt={false}
          onContactClick={() => {
            window.location.href = "mailto:kabilrs.it@gmail.com?subject=Portfolio%20Contact&body=Hi%20Kabil,%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20wanted%20to%20reach%20out!";
          }}        
        />
      </section>

      <div className="absolute bottom-5 text-sm text-gray-400 z-20">
        © 2025 Kabil R S — Built with React + Tailwind
      </div>
    </BackgroundLines>
  );
};

export default Home;
