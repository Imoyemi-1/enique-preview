import Slider from './Slider';

const Footer = () => {
  return (
    <footer>
      <div className='text-lg font-bold h-22 bg-[#f9f5fd]'>
        <Slider />
      </div>
      <div className='bg-purple-100 flex flex-col gap-1 '>
        <div className='px-7.5 pt-13 md:pt-15.5 pb-7.5 md:pb-10 flex flex-col lg:flex-row '>
          <div className='mb-10 md:mb-17 lg:mb-0 lg:mr-30.5'>
            <p className='text-[2.9rem] md:text-[4.25rem] text-[#502772] font-base'>
              Eunique
            </p>
          </div>
          <div className='mb-8 lg:mb-0 lg:mr-5 lg:min-w-39'>
            <div>
              <div className='mb-2.5'>
                <p className='text-xl'>Site Finds</p>
              </div>
              <nav className='flex flex-col gap-0.5'>
                <p>Services</p>
                <p>Gallery</p>
                <p>About us</p>
                <p>Booking Hub</p>
              </nav>
            </div>
          </div>
          <div className='mb-11 lg:mb-0 lg:mr-5 lg:min-w-39'>
            <div>
              <div className='mb-2.5'>
                <p className='text-xl'>Find Us</p>
              </div>
              <div className='flex flex-col gap-0.5'>
                <p>123 Nashville, TN</p>
                <p>LNO 7Gh</p>
                <p>Contact</p>
              </div>
            </div>
          </div>
          <div className='lg:min-w-39'>
            <div>
              <div className='mb-2.5'>
                <p className='text-xl'>Policy</p>
              </div>
              <nav className='flex flex-col gap-0.5'>
                <p>Terms & Conditions</p>
                <p>Licensing Agreement</p>
              </nav>
            </div>
          </div>
        </div>
        <div className='pl-7.5 pb-2.5 h-24 flex items-center'>
          <p className='text-sm'> © 2025 HairCo. Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
