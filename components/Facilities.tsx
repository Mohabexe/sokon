import { Maximize, Bath, BedDouble, Waves, Trees, Sofa, Car, Flame, Palmtree } from 'lucide-react';

const Facilities = () => {
  const facilities = [
    { Icon: Maximize, label: 'Multi Size' },
    { Icon: Bath, label: 'Bathrooms' },
    { Icon: BedDouble, label: 'Bedrooms' },
    { Icon: Waves, label: 'Pools' },
    { Icon: Trees, label: 'Parks' },
    { Icon: Sofa, label: 'Interior\nFurnished' },
    { Icon: Car, label: 'Parking' },
    { Icon: Flame, label: 'Heating' },
    { Icon: Palmtree, label: 'Beach' },
  ];

  return (
    <section className="w-screen flex flex-row">
      
      <div className="flex-1 relative">
        <img 
          src="/assets/pic8.png" 
          alt="Interior space" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="flex-1 bg-cadetblue text-white px-16 py-24 flex flex-col justify-center">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-5 h-0.5 bg-wheat"></div>
            <p className="uppercase tracking-[0.3em] text-[11px] text-white font-black">
              It varies from place to place.
            </p>
          </div>
          
          <h2 className="text-7xl mb-2 font-light leading-tight">
            <span className="text-white">Facilities</span>
          </h2>
          <h2 className="text-7xl mb-8 font-light leading-tight">
            <span className="text-wheat">Serenity & different</span>
          </h2>
          
          <p className="text-white leading-[1.8] mb-4 text-[16px] w-[85%]">
            Step into bliss with this remarkable place house property. Embrace a lifestyle of sun,
            <br />
            green, and unparalleled relaxation in this exquisite retreat.
          </p>
          
          <div className="grid grid-cols-3 gap-8 w-[70%] -ml-8">
            {facilities.map((facility, index) => {
              const Icon = facility.Icon;
              return (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 mb-3 flex items-center justify-center text-white">
                    <Icon size={42} strokeWidth={1.5} />
                  </div>
                  <p className="text-white text-sm font-bold whitespace-pre-line">
                    {facility.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Facilities;
