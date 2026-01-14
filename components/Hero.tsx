import Image from 'next/image';

const Hero = () => {
  return (
    <section className="h-screen w-full flex items-center justify-center ">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/assets/hero.jpg" 
          alt="Sokón Residence Interior" 
          fill 
          className="object-cover brightness-90"
          priority
          unoptimized
        />
      </div>

      <div className="relative z-10 text-center text-white px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-5 h-0.5 bg-gray-400"></div>
          <p className="uppercase tracking-[0.3em] text-[10px] font-black text-[#B2B4BB]">
            Welcome to Sokón Residence, Where
          </p>
        </div>
        <h1 className="text-4xl md:text-6xl font-header mb-8 leading-tight">
          Lavishness Meets Tranquility <br />
          in a Perfect <span className="[font-style:oblique_8deg]"> Harmony</span>
        </h1>
        <button className="border-2 border-white px-8 py-4 text-[14px] font-black uppercase tracking-widest">
          Guest Policy <Image src="/assets/Vector.png" alt="icon" width={12} height={12} className="inline-block ml-1 mb-0.5"/>
        </button>
      </div>
      <div>
        <Image 
          src="/assets/Whatsapp.png" 
          alt="Whatsapp Icon" 
          width={100} 
          height={100} 
          className="absolute bottom-0 left-2 opacity-70"
          unoptimized
        />
      </div>
    </section>
  );
};

export default Hero;