'use client';

const Glance = () => {
  

  return (
    <section className="py-24 px-12 w-screen mx-auto flex flex-col items-center bg-[#F5F5F0]">
      <div className="max-w-7xl w-full flex flex-row items-center">
        
        <div className="flex-1 -mr-14">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-5 h-0.5 bg-gray-400"></div>
            <p className="uppercase tracking-[0.3em] text-[11px] text-gray-400 font-bold">
              Charm and Character: A Home of Distinction
            </p>
          </div>
          <h2 className="text-6xl mb-8 font-light leading-tight">
            <span className="text-wheat">Sokón</span>{' '}
            <span className="text-dark-slate-gray">at a Glance</span>
          </h2>
          <p className="text-gray-600 leading-[1.8] max-w-xl text-lg opacity-70">
            Sokón Residence is an exquisite and exclusive hospitality destination 
            that offers a unique harmony of peace and luxury to discerning 
            travelers. As a premier provider of serviced apartments, we create a 
            tranquil and indulgent retreat where guests can escape the hustle 
            and bustle of everyday life and immerse themselves in a serene 
            environment. With meticulous attention to detail, Sokón Residence 
            delivers an exceptional experience, combining top-notch hospitality, 
            refined accommodations, and a sense of tranquility that ensures a 
            truly unforgettable stay
          </p>
        </div>
        
        <div className="flex-1 relative">
          <div className="relative w-full overflow-hidden">
            <img 
              src="/assets/glance.jpg" 
              alt="Interior view" 
              className="w-full h-full object-cover" 
            />
            
            <div className="absolute left-0 bottom-0 flex flex-col">
              <button 

                className="w-14 h-14 bg-white/90 hover:bg-white flex items-center justify-center transition-all duration-200 shadow-md"
                aria-label="Previous image"
              >
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 

                className="w-14 h-14 bg-white/90 hover:bg-white flex items-center justify-center transition-all duration-200 shadow-md"
                aria-label="Next image"
              >
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Glance;