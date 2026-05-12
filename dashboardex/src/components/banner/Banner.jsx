import { Button, Input, 
  Card, Typography, Dialog, DialogBody, DialogFooter 
} from '@material-tailwind/react'
import React, {useState} from 'react';
import { useForm } from 'react-hook-form';
import {useGetAllBannerQuery, useUploadBannerMutation, useUpdateBannerMutation} from "../../Features/api/exclusive.api";
import { toastSuccess, toastError } from "../../Utils/Toast.js";
const TABLE_HEAD = ["Title", "Image", "Actions"];


const Banner = () => {
  const {register, handleSubmit, reset,
     formState: { errors },
    } = useForm();
  const [open, setOpen] = React.useState(false);
  const [tempData, setTempData] = useState({});
 

  const handleOpen = (obj) => {
    setTempData(obj);
    setOpen(!open);
  } 

  const [uploadBanner, {isLoading, isError}] = useUploadBannerMutation();
  const [updateBanner, setUpdateBanner] = useUpdateBannerMutation();

  const { data, isError :BannrError, iaLoading:BannerLoading} = useGetAllBannerQuery();

  const handleBannerUpload = async (data) => {
    try {
      const formdata = new FormData();
      formdata.append("title", data.title);
      formdata.append("image", data.image[0]);
      const response = await uploadBanner(formdata);
      if (response?.data?.data) {
        toastSuccess("Banner Upload successfull")
      }
    } catch (error) {
      toastError("Banner Error Failled")
      console.log("error from handle bannner upload", error);   
    }finally{
      reset();
    }

  }

  // onChange handler
  const handleChange = (event) =>{
    const {name, value, files} = event.target;
    setTempData((prevData) => ({
      ...prevData,
      [name] : name === "image" ? files[0] : value,
    })) 
  }
  
// handleRemoveTitle
const handleRemoveTitle = () =>{
  setTempData((prev) =>{
    return{
      ...prev,
      title: ""
    }
  })
}

// handleUpdateBanner
const handleUpdateBanner = async() =>{
 
  try{
  const formdata = new FormData();
  formdata.append("title", tempData.title);
  formdata.append("bannerId", tempData._id);

  if(tempData.image?.[0]){
    formdata.append("image", data.image[0]);
  }
     
    const response = await updateBanner(formdata);
  
    if(response?.data?.data){
    toastSuccess("Banner Update Successfully");
        setOpen(false);
    }
      }catch(error){
    toastError("Failed to update banner", error)
    console.log("Error from handle update")
  }
  }


  return (
  
    <div className='flex flex-col gap-y-5'>
      <form action="" onSubmit={handleSubmit(handleBannerUpload)} className="flex flex-col gap-y-5" > 
        <Input
          size="md"
          label="Banner Title"
          color="black"
          {...register("title", { required: true })}
        />
        {errors.title && (
          <span className="text-red-500">This field is required</span>
        )}

        <div className="flex items-center justify-center w-full">
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to upload</span> or drag and
                drop
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                SVG, PNG, JPG or GIF (MAX. 800x400px)
              </p>
            </div>
            <input
              id="dropzone-file"
              type="file"
              className="hidden"
              {...register("image", { required: true })}
            />
            {errors.image && (
              <span className="text-red-500">This image is required</span>
            )}
          </label>
        </div>

        <Button
          variant="outlined"
          loading={isLoading}
          className="w-[14%]"
          type="submit"
        >
          Upload
        </Button>
      </form>
       
      <Card className="h-[460px] w-full overflow-y-scroll">
        <table className="w-full  text-center">
          <thead className="sticky top-0 z-10">
            <tr>
              {TABLE_HEAD.map((head) => (
                <th
                  key={head}
                  className="border-b border-blue-gray-100 bg-gray-200 p-4"
                >
                  <Typography
                    variant="h5"
                    color="blue-gray"
                    className="font-normal leading-none opacity-70"
                  >
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.data
              ?.slice()
              .reverse()
              .map(({ title, image, _id}, index) => {
                const isLast = index === data?.data?.length - 1;  
                const classes = isLast
                  ? "p-4"
                  : "p-4 border-b border-blue-gray-50 text-center";

                return (
                  <tr key={name}>
                    <td className={classes}>
                      <Typography
                        variant="small"
                        color="blue-gray"
                        className="font-normal"
                      >
                        {title}
                      </Typography>
                    </td>
                    <td className={classes}>
                      <div className="flex justify-center">
                        <div className="w-[300px] h-auto">
                          <img
                            src={image}
                            alt={image}
                            className="w-full h-full object-cover rounded-lg shadow-xl"
                          />
                        </div>
                      </div>
                    </td>

                    <td className={classes}>
                      <div className="flex items-center gap-x-3 justify-center">
                        <Button color="red">Delete</Button>
                        <Button color="green" onClick={() => handleOpen({title, image, _id})}>
                          Edit
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </Card>      
      <Dialog
        open={open}
        handler={handleOpen}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      >
        <DialogBody className="flex flex-col gap-y-5">
          <Input size="md" label="Title" color="black" 
            name="title"
            onChange={handleChange} 
            onClick={handleRemoveTitle}
            value={tempData.title}/>
          <div className="flex items-center justify-center w-full">
          <div className="w-full h-full">
              {tempData.image && (
                <img src={tempData?.image} alt={tempData?.image} />
              )}
            </div>
            <label
              htmlFor="dropzone-file"
              className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
            >
              {/* <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg
                  className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                  />
                </svg>
                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag and
                  drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  SVG, PNG, JPG or GIF (MAX. 800x400px)
                </p>
              </div> */}
              <input id="file" type="file" name="image" onChange={handleChange} />
            </label>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button
            variant="text"
            color="red"
            onClick={handleOpen}
            className="mr-1"
          >
            <span>Cancel</span>
          </Button>
          <Button variant="gradient" color="green" onClick={handleUpdateBanner}>
            <span>Update</span>
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
 

  )
}

export default Banner

