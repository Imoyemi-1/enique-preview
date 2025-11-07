import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FaStarOfLife } from 'react-icons/fa';

const Faq = () => {
  return (
    <section className='bg-[rgb(236,227,244)] px-5.5 pt-15 pb-24.5'>
      <div className='bg-[rgb(253,250,250)] px-5 pb-12 pt-18 md:p-5 rounded'>
        <div className='flex flex-col md:flex-row px-2 md:px-5'>
          <div className='mb-3.5  md:w-[clamp(14.15rem,calc((100%-1rem)/3),19rem)] lg:mr-10'>
            <h3 className='text-2xl  md:text-[0.95rem] lg:text-[1.55rem]/15 font-normal md:font-semibold'>
              FQA's
            </h3>
            <div>
              <h3 className='text-[3.5rem]/15 md:text-[2.35rem]/12 font-bold lg:text-6xl'>
                Frequently <br /> Asked
              </h3>
            </div>
          </div>
          <div className='w-11 h-11 md:h-10 md:w-10 lg:h-12 lg:w-12 text-purple-300 mb-6.5 md:mr-11.5 mb:mt-5 lg:mt-9.5 lg:mr-37.5'>
            <FaStarOfLife className='w-full h-full' />
          </div>
          <Accordion className='flex-1' type='single' collapsible>
            <AccordionItem value='item-1'>
              <AccordionTrigger className='text-xl md:text-lg md:font-semibold lg:py-6.5'>
                What should I do if I have a reaction to a treatment?
              </AccordionTrigger>
              <AccordionContent className='md:text-lg text-xl p-10 pt-5 border-t'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                vero nobis nulla iusto amet distinctio provident ea.
                Perspiciatis nobis praesentium delectus quo at? Magni pariatur
                facilis ipsum, quibusdam modi dignissimos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value='item-2'>
              <AccordionTrigger className='text-xl md:text-lg md:font-semibold lg:py-6.5'>
                Do you offer package deals for multiple services?
              </AccordionTrigger>
              <AccordionContent className='md:text-lg text-xl p-10 pt-5 border-t'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                vero nobis nulla iusto amet distinctio provident ea.
                Perspiciatis nobis praesentium delectus quo at? Magni pariatur
                facilis ipsum, quibusdam modi dignissimos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value='item-3'>
              <AccordionTrigger className='text-xl md:text-lg md:font-semibold lg:py-6.5'>
                Do I need to leave a deposit when booking?
              </AccordionTrigger>
              <AccordionContent className='md:text-lg text-xl p-10 pt-5 border-t'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                vero nobis nulla iusto amet distinctio provident ea.
                Perspiciatis nobis praesentium delectus quo at? Magni pariatur
                facilis ipsum, quibusdam modi dignissimos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value='item-4'>
              <AccordionTrigger className='text-xl md:text-lg md:font-semibold lg:py-6.5'>
                What is your late arrival policy?
              </AccordionTrigger>
              <AccordionContent className='md:text-lg text-xl p-10 pt-5 border-t'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                vero nobis nulla iusto amet distinctio provident ea.
                Perspiciatis nobis praesentium delectus quo at? Magni pariatur
                facilis ipsum, quibusdam modi dignissimos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value='item-5'>
              <AccordionTrigger className='text-xl md:text-lg md:font-semibold lg:py-6.5'>
                What payment methods do you accept?
              </AccordionTrigger>
              <AccordionContent className='md:text-lg text-xl p-10 pt-5 border-t'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                vero nobis nulla iusto amet distinctio provident ea.
                Perspiciatis nobis praesentium delectus quo at? Magni pariatur
                facilis ipsum, quibusdam modi dignissimos.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value='item-6'>
              <AccordionTrigger className='text-xl md:text-lg md:font-semibold lg:py-6.5'>
                What if I have special accessibility needs?
              </AccordionTrigger>
              <AccordionContent className='md:text-lg text-xl p-10 pt-5 border-t'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                vero nobis nulla iusto amet distinctio provident ea.
                Perspiciatis nobis praesentium delectus quo at? Magni pariatur
                facilis ipsum, quibusdam modi dignissimos.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faq;
