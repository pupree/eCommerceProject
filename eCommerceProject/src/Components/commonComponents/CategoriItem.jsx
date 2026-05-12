import React from 'react'

const CategoriItem = ({itemData}) => {
  return (
    <div className='mt-20' key={itemData._id}>
      <div className='w-full cursor-pointer text-text_black000000 transition hover:bg-red_DB4444 hover:text_whiteFAFAFA h-[145px] bg-transparent rounded border-[1px] border-text_black7D8184 flex items-center justify-center'>
          <div className='flex flex-col items-centergap-y-3'>
            <span className='text-[30px]'>{itemData.img}</span>
            <h1 className='text-lg font-poppins font-normal'>{itemData.name}</h1>
          </div>
      </div>
    </div>
  )
}

export default CategoriItem