import { Button, Card, Dialog, DialogBody, DialogFooter, Input, Typography, Select, Option } from '@material-tailwind/react';
import React, {useState} from 'react';
import {exclusiveApi, useGetCategoriQuery, useGetsubCategoriQuery} from "../../Features/api/exclusive.api.js";
import axios from "axios";
import {toastSuccess} from "../../Utils/Toast.js";
import {useDispatch} from "react-redux";



const Subcategori = () => {
  const dispatch = useDispatch();
  const {
    data,
    isLoading: categoriLoading,
    isError: categoriDataError,
  } = useGetCategoriQuery();

  const {
    data: subCategoriData,
    isLoading,
    isError,
  } = useGetsubCategoriQuery();

     const [open, setOpen] = React.useState(false);
      const TABLE_HEAD = ["Name", "Categori", "Date", "Actions"];
      const TABLE_ROWS = [
        {
          name: "John Michael",
          job: "Manager",
          date: "23/04/18",
        },
        {
          name: "Alexa Liras",
          job: "Developer",
          date: "23/04/18",
        },
        {
          name: "Laurent Perrier",
          job: "Executive",
          date: "19/09/17",
        },
        {
          name: "Michael Levi",
          job: "Developer",
          date: "24/12/08",
        },
        {
          name: "Richard Gran",
          job: "Manager",
          date: "04/10/21",
        },
        {
          name: "Richard Gran",
          job: "Manager",
          date: "04/10/21",
        },
        {
          name: "Michael Levi",
          job: "Developer",
          date: "24/12/08",
        },
        {
          name: "Richard Gran",
          job: "Manager",
          date: "04/10/21",
        },
        {
          name: "Richard Gran",
          job: "Manager",
          date: "04/10/21",
        },
        {
          name: "Michael Levi",
          job: "Developer",
          date: "24/12/08",
        },
      ];
 
      const handleOpen = ()=> setOpen(!open);

      const [subCategoriInfo, setSubCategoriInfo] = useState({
        name: "",
        Categori: "",
      });
      const [loading, setLoading] = useState(false);

      const handleOnChange = (event) => {
        if (typeof event === "string") {
          // This means it's from the <Select> component
          subCategoriInfo((prev) => ({
            ...prev,
            categori: event, // Directly use the value
          }));
        } else {
          // Regular input field
          const { id, value } = event.target;
          setSubCategoriInfo((prev) => ({
            ...prev,
            [id]: value,
          }));
        }
      };

        // handleCreateSubcategory
  const handleCreateSubcategori = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:4000/api/v1/subcategori",
        {
          name: subCategoriInfo.name,
          categori: subCategoriInfo.categori,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.statusText == "OK") {
        toastSuccess("Subcategory create sucessfull");
        dispatch(exclusiveApi.util.invalidateTags(["subcategori"]));
      }
    } catch (error) {
      console.log("error form handleCreateSubcategory futnion ", error);
    } finally {
      setLoading(false);
    }
  };

      
 return (
    <div className='flex flex-col gap-y-5'>
      <Input size='md' label='SubCategori Name' id='name' color='black'/>
      <Select color="purple" label="Select Categori" id="categori" onChange={handleOnChange}>

      {data?.data.map((item) => (
            <Option value={item._id} key={item._id}>
              {item.name}
            </Option>
          ))}
      </Select>
      <Button variant="filled" color='green' loading={loading} onClick={handleCreateSubcategori} className='w-[25%]'>
        Create
      </Button>

      {/* Sub Categori list */}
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
          {subCategoriData?.data?.map(({ name, categori, createdAt }, index) => {
            const isLast = index === subCategoriData?.data.length - 1;
            const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50 text-center";
 
            return (
              <tr key={name}>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {name}
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {categori.name}
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {createdAt}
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
 
            <Input size='md' label='Name' color='black'/>
            <Select color="purple" label="Select Category">
              <Option>Material Tailwind HTML</Option>
              <Option>Material Tailwind React</Option>
              <Option>Material Tailwind Vue</Option>
              <Option>Material Tailwind Angular</Option>
              <Option>Material Tailwind Svelte</Option>
            </Select>      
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

export default Subcategori
