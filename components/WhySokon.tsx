const WhySokon = () => {
  return (
    <section className="w-screen flex flex-row">
      
      <div className="flex-1 bg-cadetblue text-white px-16 py-12 flex flex-col justify-center">
        <div className="max-w-2xl mt-24" >
          <div className="flex items-center gap-4 ">
            <div className="w-5 h-0.5 bg-white opacity-70"></div>
            <p className="uppercase text-[11px] text-white/80 font-bold">
              Sokón Residence
            </p>
          </div>
          
          <h2 className="text-6xl mb-5 font-light leading-tight">
            <span className="text-white">Why </span>
            <span className="text-wheat">Sokón</span>
          </h2>
          
          <div className="text-white w-[128%]">
            <div>
              <h3 className="font-semibold my-1.5">Tranquil:</h3>
              <p className="text-[18px]">
                Sokón Residence is designed to create an atmosphere of serenity and tranquility. From the moment you step foot
              </p>
              <p className="text-[18px]">
                onto the property, you will be enveloped in a sense of calmness that permeates every corner. The peaceful surroundings provide a respite from the chaos of everyday life, allowing guests to unwind and rejuvenate.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold my-1.5">Luxury:</h3>
              <p className="text-[18px]">
                Sokón Residence spares no expense when it comes to luxury. From opulent accommodations to world-class
              </p>
              <p className="text-[18px]">
                amenities, every aspect of our serviced apartments is crafted to provide an exceptional experience. Guests can
              </p>
              <p className="text-[18px]">
                indulge in lavish comforts and plush furnishings, ensuring a stay that is nothing short of extraordinary.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold my-1.5">Exclusive Hospitality:</h3>
              <p className="text-[18px]">
                At Sokón Residence, hospitality is not just a service—it's an art form. The dedicated team of professionals is
              </p>
              <p className="text-[18px]">
                committed to providing personalized and attentive service, catering to the unique needs and preferences of each
              </p>
              <p className="text-[18px]">
                guest. Whether it's arranging special experiences or anticipating every detail, the staff at Sokón Residence goes
              </p>
              <p className="text-[18px]">
                above and beyond to ensure a memorable and enjoyable stay.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <img 
          src="/assets/Background.png" 
          alt="Dining area" 
          className="w-full h-full object-cover" 
        />
      </div>

    </section>
  );
};

export default WhySokon;
