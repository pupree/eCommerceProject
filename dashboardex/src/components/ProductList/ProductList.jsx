import { Button, Card, Dialog, DialogBody, DialogFooter, Input, Typography, Option, Select } from '@material-tailwind/react';
import React from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {useGetAllproductQuery} from "../../Features/api/exclusive.api.js";

const ProductList = () => {
      const [open, setOpen] = React.useState(false);
       const [value, setValue] = React.useState('');
      const TABLE_HEAD = ["Name", "Description", "Price", "Image", "Categori", "SubCategori", "Actions"];
      const TABLE_ROWS = [
        {
          Name: "Sample Product",
          Description: "This is a sample product description.",
          Price: "$25.99",
          Image: "https://example.com/sample-image.jpg",
          Category: "Electronics",
          SubCategory: "Gadgets",
          Actions: "View | Edit | Delete",
        },
        {
          Name: "Another Product",
          Description: "Another sample description for a product.",
          Price: "$45.00",
          Image: "https://example.com/another-image.jpg",
          Category: "Home Appliances",
          SubCategory: "Kitchen",
          Actions: "View | Edit | Delete",
        },
      ];
      // handleOpen
      const handleOpen = () => setOpen(!open);  
      // fetch all product
  const { data, isLoading, isError } = useGetAllproductQuery();
  console.log(data?.data);

  return (
    <div>
            <Card className="h-[575px] mt-10 w-full overflow-y-scroll">
      <table className="w-full text-center">
        <thead className='sticky top-0 z-10'>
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
          {data?.data.map(({ Name, Description, Price, Image, Categori, SubCategori, }, index) => {
            const isLast = index === TABLE_ROWS.length - 1;
            const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50 text-center";
 
            return (
              <tr key={Name}>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {Name}
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                    dangerouslySetInnerHTML={{ __html: Description }}
                  />
                    {/* {Description}
                  </Typography> */}
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {Price}
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    <img src={Image} alt="Missing" className="w-[100px] h-[100px] rounded object-contain"/>
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {Categori.name}
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {SubCategori.name}
                  </Typography>
                </td>
                <td className={classes}>
                  <div className='flex items-center gap-x-3 justify-center'>
                    <Button color='red'>Delete</Button>
                    <Button color='green' onClick={handleOpen}>Edit</Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
    {/* dialog box */}
    <Dialog
        open={open}
        handler={handleOpen}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      >
        <DialogBody className="flex flex-col gap-y-5 p-10">
 
              <>
                  <div className='flex flex-col gap-y-10'>
                          <Input size="md" label="Product Name" />
                      <div className=''>
                          <label htmlFor="description" className='mb-2 inline-block'>Description</label>
                          <ReactQuill theme="snow" value={value} onChange={setValue} className='h-[200px]'/>;
                      </div>
                      <Input size="md" label="Product Price" type='number'/>
                      <div className='flex items-start justify-between'>
                          <div className="w-[30%]">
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
                      
                      />
                      
                    </label>
                  </div>
                          </div>
                          <div className='w-[65%] flex flex-col gap-y-24'>
                          <div className='flex justify-between'>
                              <div className='w-[45%] flex flex-col gap-y-10'>
                          <Select color="purple" label="Select Category">
                              <Option>Material Tailwind HTML</Option>
                              <Option>Material Tailwind React</Option>
                              <Option>Material Tailwind Vue</Option>
                              <Option>Material Tailwind Angular</Option>
                              <Option>Material Tailwind Svelte</Option>
                          </Select>
                          <Input size="md" label="Product Discount" type='number'/>
                              </div>
                              <div className='w-[45%] flex flex-col gap-y-10'>
                          <Select color="purple" label="Select SubCategory">
                              <Option>Material Tailwind HTML</Option>
                              <Option>Material Tailwind React</Option>
                              <Option>Material Tailwind Vue</Option>
                              <Option>Material Tailwind Angular</Option>
                              <Option>Material Tailwind Svelte</Option>
                          </Select>
                          <Input size="md" label="Product Stock" type='number'/>
                              </div>                 
                          </div>
                          <Input size="md" label="Product Reviews" type='number'/>
                          </div>          
                      </div>  
                      <Button variant="filled" color='green' loading={false} className='w-[10%]'>
                              Upload
                      </Button>       
                  </div>
              </>
        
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
          <Button variant="gradient" color="green" onClick={handleOpen}>
            <span>Update</span>
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  )
}

export default ProductList
