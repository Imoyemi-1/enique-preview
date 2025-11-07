import { Button } from '@/components/ui/button';
import Slider from './Slider';

const HomeAbout = () => {
  return (
    <section className='grid md:grid-cols-2 '>
      <div className='flex-1'>
        <picture>
          {/* <source media='(min-width:1000px)' srcSet='appoint3.avif' />
          <source media='(min-width:750px)' srcSet='aboutImg-2.avif' /> */}
          <img
            className='w-full object-cover object-top max-h-[599px]'
            src='/enique-about.jpg'
            alt='model-female'
          />
        </picture>
      </div>
      <div className='md:row-start-2 md:col-span-2 overflow-hidden h-12'>
        <Slider />
      </div>
      <div className='flex-1 px-7.5 py-13 lg:px-2.5 md:px-10 bg-[#f0e3fb] flex justify-center items-center'>
        <div className='max-w-151.25 md:pl-10'>
          <h3 className='mb-3 md:mb-6 font-extrabold text-[#502772] text-[2.82rem]/14 md:text-[2.5rem]/10 lg:text-6xl font-playfair '>
            Experienced <br /> Hairstylist
          </h3>
          <p className='mb-[1.88rem] md:mb-15 lg:text-[1.38rem]  font-medium text-[1.35rem] md:text-lg max-w-143.5 md:max-w-120'>
            Our trained technicians use only the highest quality products and
            latest techniques to ensure your hairs are not just beautiful, but
            healthy too.
          </p>
          <Button
            variant='outline'
            className='w-42 h-11 md:h-9 lg:h-10 bg-transparent  rounded-4xl font-Instrument text-lg shadow-none border border-[#502772] text-[#502772] hover:scale-95 hover:bg-[#502772] hover:text-white duration-300 ease-linear'
          >
            View Work
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;
