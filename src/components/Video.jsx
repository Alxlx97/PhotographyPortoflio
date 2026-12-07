import bgMp4 from '../assets/video/SD_Waves.mp4';
import bgWebm from '../assets/video/SD_Waves.webm';

export default function Video({ children }) {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay loop muted playsInline
        aria-hidden="true"
      >
        <source src={bgWebm} type="video/webm" />
        <source src={bgMp4} type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 bg-black/40 -z-10" />
      <div className="relative mx-auto w-full max-w-[1705px]">{children}</div>
    </section>
  );
}