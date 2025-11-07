import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

const HomeContact = () => {
  return (
    <section className='py-6.5'>
      <div className='flex flex-col lg:flex-row'>
        <picture className='flex-1'>
          {/* <source media='(min-width:1000px)' srcSet='servicesImd2.avif' /> */}
          <img
            className='rounded-tr-lg rounded-br-lg w-full h-full rounded-xl rounded-b-none object-cover object-[50%_50%]'
            src='/eunique-cont.jpg'
            alt='model-3'
          />
        </picture>
        <div className='py-12 px-6 lg:p-6.5 flex-1'>
          <h2 className='mb-3.5 text-[2.8rem]/14 md:text-[1.88rem] max-w-xl lg:text-[1.58rem] font-semibold'>
            Need to speak with an expert?
          </h2>
          <p className='text-[1.065rem] font-medium max-w-152.25 md:max-w-141 text-pretty'>
            Our goal is to provide exceptional care and deliver hair styles that
            are as beautiful as they are look. Book your appointment today and
            experience the best in Hair artistry.
          </p>
          <div className='p-12 px-1.5'>
            <form>
              <FieldSet>
                <FieldGroup>
                  <Field>
                    <FieldLabel className='mb-2 text-sm' htmlFor='name'>
                      Name *
                    </FieldLabel>
                    <Input
                      required
                      className='py-2 pl-3 pr-0.5 border-0 border-b shadow-none rounded-none border-[#3B3264] text-[rgb(46,43,42)]'
                      id='name'
                      type='text'
                    />
                  </Field>
                  <Field>
                    <FieldLabel className='mb-2 text-sm' htmlFor='email'>
                      Email *
                    </FieldLabel>
                    <Input
                      required
                      className='py-2 pl-3 pr-0.5 border-0 border-b shadow-none rounded-none border-[#3B3264] text-[rgb(46,43,42)]'
                      id='email'
                      type='email'
                    />
                  </Field>
                  <Field>
                    <FieldLabel className='mb-2 text-sm' htmlFor='feedback'>
                      Note to Hairstylist *
                    </FieldLabel>
                    <Textarea
                      required
                      className=' resize-none py-2 pl-3 pr-0.5 border-0 border-b shadow-none rounded-none border-[#3B3264] text-[rgb(46,43,42)]'
                      id='feedback'
                      rows={4}
                    />
                  </Field>
                  <Field orientation='horizontal'>
                    <Checkbox
                      className='accent-[#CBB3E329]'
                      id='checkout-7j9-same-as-shipping-wgm'
                    />
                    <FieldLabel
                      htmlFor='checkout-7j9-same-as-shipping-wgm'
                      className='font-normal text-base'
                    >
                      Yes, subscribe me to your newsletter
                    </FieldLabel>
                  </Field>
                  <Button
                    className='bg-[#CBB3E329] border rounded-3xl px-3.5 py-2.5 h-10.5 text-[#3B3264] border-[#3B3264] text-lg font-medium hover:text-white hover:border-purple-400 duration-300 ease-in-out hover:bg-purple-400'
                    type='submit'
                  >
                    Let's Talk
                  </Button>
                </FieldGroup>
              </FieldSet>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
