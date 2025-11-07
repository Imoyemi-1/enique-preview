import React, { useEffect, useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetDescription,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { RiMenu2Line } from 'react-icons/ri';

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1000);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className='relative'>
        <div className='absolute top-0 left-0 bg-transparent flex items-end w-full  min-h-25 z-50'>
          <div className='p-2.5 md:p-3.5 flex h-full  justify-between items-center w-full'>
            <h2 className='ml-4.5 text-[2.815rem] text-[#fdfafa]'>
              <a href=''>Eunique</a>
            </h2>
            <nav className='hidden lg:flex bg-[#F0E3Fb] px-4.5 py-1 rounded mr-2.5'>
              <a
                href='#'
                className='p-3.5 hover:underline duration-400 ease-initial transition-[underline]'
              >
                Services
              </a>
              <a
                href='#'
                className='p-3.5 hover:underline duration-400 ease-initial transition-[underline]'
              >
                Gallery
              </a>
              <a
                href='#'
                className='p-3.5 hover:underline duration-400 ease-initial transition-[underline]'
              >
                About us
              </a>
              <a
                href='#'
                className='p-3.5 hover:underline duration-400 ease-initial transition-[underline]'
              >
                Booking Hub
              </a>
            </nav>
            {isMobile && (
              <Sheet>
                <SheetTrigger>
                  {' '}
                  <div className='mr-2.5 bg-[#F0E3Fb] min-h-14 w-17.5 rounded flex items-center justify-center'>
                    <RiMenu2Line className='w-7.5 h-7.5' />
                  </div>
                </SheetTrigger>
                <SheetContent className='bg-[#f9f5fd] w-full flex justify-center pl-15'>
                  <SheetHeader>
                    <SheetTitle></SheetTitle>
                    <SheetDescription></SheetDescription>
                  </SheetHeader>
                  <nav className='flex flex-col gap-1 text-sm font-medium text-[#502772] '>
                    <SheetClose className='py-2.5' asChild>
                      <a
                        href='#'
                        className='py-2 px-4 hover:bg-gray-50 text-4xl'
                      >
                        Services
                      </a>
                    </SheetClose>
                    <SheetClose className='py-2.5' asChild>
                      <a
                        href='#'
                        className='py-2 px-4 hover:bg-gray-50 text-4xl'
                      >
                        Gallery
                      </a>
                    </SheetClose>
                    <SheetClose className='py-2.5' asChild>
                      <a
                        href=''
                        className='py-2 px-4 hover:bg-gray-50 text-4xl'
                      >
                        About us
                      </a>
                    </SheetClose>
                    <SheetClose className='py-2.5' asChild>
                      <a
                        href=''
                        className='py-2 px-4 hover:bg-gray-50 text-4xl'
                      >
                        Booking Hub
                      </a>
                    </SheetClose>
                  </nav>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
