import { Button } from '@/components/ui/button';

const services = [
  {
    name: 'Frontal Wig Install',
    price: 265,
  },
  {
    name: 'Double Frontal Ponytail',
    price: 350,
  },
  {
    name: 'Flipover Method Sew In',
    price: 265,
  },
  {
    name: 'Frontal Quickweave',
    price: 250,
  },
  {
    name: 'Closure Wig Install',
    price: 250,
  },
];
const HomeServices = () => {
  return (
    <section className='p-2.5'>
      <div className='bg-[#E1CBF530] px-6 py-5 rounded grid lg:grid-cols-[1fr_350px] gap-x-8'>
        <div className='bg-[#fdfafa] lg:col-start-2 lg:col-end-3 lg:row-span-2'>
          <img
            className='mb-9 rounded-2xl rounded-b-none h-h-full w-full object-cover max-h-[17.4375rem]'
            src='kris-working.avif'
            alt='model'
          />
          <h2 className='mx-6 font-playfair text-2xl text-center font-semibold'>
            Frontal Wig Made & Installed
          </h2>
          <p className='mx-6 pb-4 text-lg italic font-semibold text-center'>
            1 hr 30 min • $450
          </p>
          <div className='flex flex-col items-center justify-center p-6 pt-0 border-t border-gray-300 mx-6'>
            <h4 className='mb-2 my-4 text-lg'>Book your next session</h4>
            <div className='flex flex-col gap-3 my-1 items-center justify-center'>
              <p>30 October 2025</p>
              <div className='flex gap-2'>
                <Button
                  variant='outline'
                  className='bg-[#E1CBF530] w-20 px-2 rounded  font-Instrument text-base text-[#502772] border-[#502772] hover:scale-95 hover:bg-[#502772] hover:text-white duration-300 ease-linear'
                >
                  10:00 am
                </Button>
                <Button
                  variant='outline'
                  className='bg-[#E1CBF530] w-20 px-2 rounded  font-Instrument text-base text-[#502772] border-[#502772] hover:scale-95 hover:bg-[#502772] hover:text-white duration-300 ease-linear'
                >
                  12:00 am
                </Button>
                <Button
                  variant='outline'
                  className='bg-[#E1CBF530] w-20 px-2 rounded  font-Instrument text-base text-[#502772] border-[#502772] hover:scale-95 hover:bg-[#502772] hover:text-white duration-300 ease-linear'
                >
                  11:00 am
                </Button>
              </div>
            </div>
            <div className='mt-5'>
              <p className='underline text-[#502772] hover:opacity-85 cursor-pointer'>
                See more dates and times
              </p>
            </div>
          </div>
        </div>
        <div className='md:pt-6 lg:col-start-1 lg:col-end-2 lg:row-start-1'>
          <h2 className='text-[#502772] text-[1.575rem] font-semibold font-playfair h-33 md:h-18.5  flex items-center w-full'>
            Our Service List
          </h2>
        </div>
        <div className='pb-10.5 mb:pb-13.5'>
          {services.map((ls, index) => (
            <div
              key={index}
              className='py-8 mx-4 md:mx-0 border-b  border-gray-300 flex flex-col md:flex-row   md:items-center md:justify-between'
            >
              <div className='md:min-w-50'>
                <h3 className='text-xl md:text-[1.25rem] mb-2.5 md:mb-0 font-medium w-auto'>
                  {ls.name}
                </h3>
              </div>
              <div>
                <p className='text-[#502772] text-[1.185rem] md:text-lg mb-6.5 md:mb-0 '>
                  ${ls.price}
                </p>
              </div>
              <Button
                variant='outline'
                className='bg-[#E1CBF530] py-5 md:py-2 md:px-3.5 w-full md:w-39 md:h-10 px-2 rounded  font-Instrument text-[1.065rem] text-[#502772] border-[#502772]  hover:bg-[#502772] hover:text-white duration-300 ease-linear'
              >
                Book Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
