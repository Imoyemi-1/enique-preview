import { FaStar } from 'react-icons/fa6';

const testimonial = [
  {
    name: 'Isabella',
    description:
      'I recently got a Glueless Frontal Wig with  Installed, and the attention to detail was incredible, i felt so cared for and relaxed.',
    rate: 3,
  },
  {
    name: 'Kristina',
    description:
      'I recently got a Glueless Frontal Wig with  Installed, and the attention to detail was incredible, i felt so cared for and relaxed.',
    rate: 3,
  },
  {
    name: 'Makalla',
    description:
      'I recently got a Glueless Frontal Wig with  Installed, and the attention to detail was incredible, i felt so cared for and relaxed.',
    rate: 3,
  },
];

const HomeTestimonial = () => {
  return (
    <section className='px-8 pt-12.5 pb-15 md:px-8.5 md:py-20'>
      <div className='grid  md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-7 place-items-center'>
        {testimonial.map((ts, ind) => (
          <article
            key={ind}
            className={`${
              ind === 2 && testimonial.length === 3
                ? 'md:col-span-2 lg:col-span-1 md:justify-self-center'
                : ''
            } md:p-3.5 md:min-w-[18.8rem] lg:min-w-auto lg:max-w-auto md:max-w-[27.5rem] md:mx-auto mx-auto max-w-132.5 p-4  flex flex-col justify-center items-center`}
          >
            <div className='flex mb-5 '>
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  className={`w-6 h-6 md:w-6.5 md:h-6.5 lg:w-9 lg:h-9 mr-2.5 ${
                    index === 0
                      ? 'mt-5 '
                      : index % 2 === 1
                      ? 'mt-2 '
                      : index === 4
                      ? 'mt-5 '
                      : 'mt-0'
                  }  `}
                />
              ))}
            </div>
            <h2 className='mb-5 text-[1.75rem] md:text-lg lg:text-xl font-medium'>
              {ts.name}
            </h2>
            <p className='text-lg text-center'>"{ts.description}"</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default HomeTestimonial;
