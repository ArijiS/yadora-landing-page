import React, { useCallback } from 'react';
import { IoMdCloseCircle } from 'react-icons/io';
import { useEffect } from 'react';

const Modal = ({children, modalName, currentModal, setCurrentModal}) => {

  const displayModal = modalName === currentModal;

  const handleCloseModal = useCallback(
    () => setCurrentModal(""), [setCurrentModal] 
  );
  

   const handleModalEscape = useCallback(
    (e)=>{ e.key === "Escape" && handleCloseModal()}, [handleCloseModal]
   );

  useEffect(
    ()=>{
      displayModal && document.addEventListener(
        "keydown", handleModalEscape
      );
      return ()=> document.removeEventListener("keydown", handleModalEscape);
    },
    [displayModal, handleModalEscape]
    
  );

 

  return (
    <div className={`${displayModal ? "visible bg-primary-800/70" : "invisible bg-transparent"} fixed top-0 left-0 bottom-0 right-0 z-20 flex justify-center items-center px-4 sm:px-8 md:px-16 xl:px-24 transition-all duration-300`} onClick = {(e)=> e.target === e.currentTarget && setCurrentModal("")}>

        <div className={`${displayModal ? "visible opacity-100" : "hidden opacity-0"} relative flex basis-[41.25rem] flex-col rounded-2xl bg-white transition-all duration-300`}>
            {children}
            <IoMdCloseCircle className={`absolute  -top-14 -right-0 md:-right-12 size-12 text-white cursor-pointer opacity-50 hover:opacity-80 hover:text-accent-500 transition-all duration-200`} onClick={handleCloseModal}/>
        </div>
        
    </div>
  )
}

export default Modal;