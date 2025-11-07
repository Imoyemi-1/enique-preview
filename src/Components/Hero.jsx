import { Button } from '@/components/ui/button';
import Slider from './Slider';

const Hero = () => {
  return (
    // <section className='flex flex-col bg-white shadow-[0_1px_2px_#090d030d] m-2 rounded-xl border border-[rgb(224,224,230)]'>
    //   <div className='relative '>
    //     <picture>
    //       <source media='(min-width:1000px)' srcSet='kris-hero-1.jpg' />
    //       <source media='(min-width:750px)' srcSet='kris-hero-1.jpg' />
    //       <img
    //         className='w-full h-full rounded-xl rounded-b-none object-cover object-[50%_50%] min-h-[720px] lg:min-h-[906px]'
    //         src='/kris-hero-1.jpg'
    //         alt='hero background'
    //         style={{
    //           imageRendering: 'crisp-edges',
    //           filter: 'contrast(1.1) saturate(1.1)',
    //         }}
    //       />
    //     </picture>
    //     <div className='absolute inset-0 flex flex-col  justify-end pl-10 pb-10 md:pl-14 md:pb-15 lg:pb-0 lg:-translate-y-1/2 lg:top-1/2'>
    //       <div className='mb-11'>
    //         <h1 className='text-[#fdfafa] text-6xl md:text-[5rem]/18  font-bold mb-4 font-playfair'>
    //           Beautiful <br />
    //           Hairs For <br /> <span className='italic'>Months</span> .
    //         </h1>
    //         <p className='text-2xl text-[#fdfafa] text-pretty'>
    //           Get Perfect Styles, Every Time With Us.
    //         </p>
    //       </div>
    //
    //     </div>
    //   </div>
    //
    // </section>
    <section>
      <div className='relative h-screen w-full overflow-hidden bg-black'>
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className='absolute inset-0 w-full h-full object-cover object-[80% 80%]  opacity-90'
        >
          <source src='/euniquehero.mp4' type='video/mp4' />
        </video>

        {/* Overlay */}
        <div className='absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60' />

        {/* Content */}
        <div className='relative z-10 flex flex-col items-center justify-center h-full text-center px-6'>
          <h1 className='text-5xl md:text-7xl font-bold text-white mb-6'>
            YOUR HAIR. <br /> OUR PASSION
          </h1>
          <p className='text-xl md:text-2xl text-white/90 mb-10 max-w-2xl'>
            Get premium installs that look natural and last,Every Time With Us.
          </p>

          <Button
            variant='outline'
            className=' text-black px-10 py-6 rounded-full text-lg hover:text-white hover:bg-transparent font-Instrument shadow-2xl duration-300 ease-linear  bg-[#fdfafa]'
          >
            Book Your Transformation
          </Button>
        </div>
      </div>
      <div className='h-20 text-lg font-bold flex items-center bg-[#F0E3FB] rounded-b-xl'>
        <Slider />
      </div>
    </section>
  );
};

export default Hero;
