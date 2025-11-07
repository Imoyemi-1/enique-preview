import { Button } from '@/components/ui/button';

const LashAppointment = [
  {
    name: 'Traditonal Quickweave',
    price: '225',
    img: 'enique-ser3.jpg',
  },
  {
    name: 'Frontal Wig Install ',
    price: '250',
    img: 'eunique-ser1.jpg',
  },
  {
    name: 'Closure Wig Install',
    price: '250',
    img: 'eunique-ser5.jpg',
  },
];

const Appointment = () => {
  return (
    <section>
      <div className='mx-auto md:max-w-[32.25rem] lg:max-w-[41.875rem] flex flex-col items-center py-14 pb-10 px-7 md:py-24'>
        <p className='mb-5.5 md:mb-7.5 text-[1.065rem] font-Instrument'>
          Book Your Next Appointment
        </p>
        <h2 className='font-normal text-3xl md:text-[2.8rem]  font-playfair text-center text-pretty'>
          Your Destination for Beautiful, Healthy Hairs That Last.
        </h2>
        <Button
          variant='outline'
          className='mt-7.5 md:mt-11 w-41 h-10  rounded-4xl font-Instrument text-[1.065rem] bg-[#fdfafa] '
        >
          Hair Treatments
        </Button>
      </div>
      <div className='p-6 pb-10.5 grid md:grid-cols-2  lg:grid-cols-3 gap-4 lg:gap-7 place-items-center'>
        {LashAppointment.map((ls, index) => (
          <div
            key={index}
            className={`${
              index === 2 && LashAppointment.length === 3
                ? 'md:col-span-2 lg:col-span-1 md:justify-self-center'
                : ''
            } pb-7.5 md:pb-11.5 md:min-w-[21rem] lg:min-w-auto lg:max-w-auto md:max-w-[28.1rem] md:mx-auto`}
          >
            <div className='relative mb-4.5 md:mb-8.5 aspect-3/4'>
              <img
                className='w-full h-full max-w-[480px] rounded-xl object-cover'
                src={ls.img}
                alt={ls.name}
              />
              <div className='absolute inset-0 flex flex-col  justify-end px-6 md:px-10 py-5'>
                <Button
                  variant='outline'
                  className='h-11 rounded-4xl font-Instrument  text-lg bg-[#fdfafa] hover:bg-purple-300 hover:text-white duration-500 transition-colors'
                >
                  Book Now
                </Button>
              </div>
            </div>
            <h3 className='mb-2.5 md:mb-4 text-4xl md:text-2xl lg:text-[1.5rem]'>
              {ls.name}
            </h3>
            <h4 className='text-[#8970A1] text-xl md:text-lg lg:text-xl'>
              ${ls.price}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Appointment;
