const Destinations = () => {
  const properties = [
    {
      image: '/assets/pic6',
      location: 'REHAB CITY, NEW CAIRO',
      title: 'Caramel Apartment',
    },
    {
      image: '/assets/Link.png',
      location: 'REHAB CITY, NEW CAIRO',
      title: 'Rehab Vanilla Apartment',
    },
    {
      image: '/assets/pic7',
      location: 'MAADI, CAIRO',
      title: 'Hilton Nile F19-B-4-IV',
    },
    
  ];

  return (
    <section className="py-24 px-12 w-screen mx-auto flex flex-col items-center bg-white">
      <div className="max-w-7xl w-full">
        
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-5 h-0.5 bg-gray-400 font-bold"></div>
            <p className="uppercase tracking-[0.3em] text-[11px] text-gray-400 font-medium">
              Explore
            </p>
          </div>
          <h2 className="text-6xl font-light text-dark-slate-gray">
            Our Destinations
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {properties.map((property, index) => (
            <div key={index} className="group cursor-pointer max-w-sm">
              <div className="relative overflow-hidden mb-4 aspect-3/5">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="w-5 h-px bg-gray-300"></div>
                    <p className="uppercase tracking-[0.25em] text-[10px] font-bold">
                      {property.location}
                    </p>
                  </div>
                  <h3 className="text-3xl font-normal leading-tight pb-5">
                    {property.title}
                  </h3>
                </div>
                

              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Destinations;
