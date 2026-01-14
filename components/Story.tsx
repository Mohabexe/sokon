const Story = () => {
  return (
    <section className="py-24 px-12 w-screen mx-auto flex flex-col items-center bg-white">
      <div className="max-w-7xl w-full flex flex-row gap-16 items-center">
        <div className="flex-1">
          <div className="relative w-full ">
            <img 
              src="/assets/Container.png" 
              alt="Story behind the brand" 
              className="w-[90%] h-[90%] object-cover" 
            />
          </div>
        </div>
        <div className="flex-1 -ml-14 ">
          <div className="flex items-center justify-center gap-4 mb-6 w-[80%]">
            <div className="w-5 h-0.5 bg-gray-400 "></div>
            <p className="uppercase tracking-[0.3em] text-[11px] text-gray-400 font-bold">
              Sokon Residence
            </p>
          </div>
          <h2 className="text-6xl mb-8 font-light text-dark-slate-gray text-center  w-[75%]">
            Story Behind The Brand
          </h2>
          <div className="text-gray-600 leading-normal text-lg space-y-6 opacity-70 w-[85%]">
            <p>
              Sokón Residence, a collective of visionary engineers, is poised to 
              revolutionize the hospitality industry with a commitment to 
              unparalleled standards of excellence. Our ethos revolves around 
              crafting living spaces that embody perfection, meticulously 
              finished to the highest standards, and distinguished by an 
              unwavering attention to detail.
            </p>
            <p>
              At Sokón Residence, we blend the precision of engineering with the 
              warmth of hospitality to set a new benchmark in serviced 
              apartments. Our fully finished units are a testament to our 
              dedication to quality, ensuring that every aspect is perfected to 
              exceed expectations. We are redefining modern living by offering 
              serviced apartments that perfectly balance home-like comfort and 
              world-class hospitality. Welcome to Sokón Residence, where 
              exceptional standards redefine luxury living.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
