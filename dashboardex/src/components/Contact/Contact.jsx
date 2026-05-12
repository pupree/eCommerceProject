import { Button, Card, Dialog, DialogBody, DialogFooter, Typography} from '@material-tailwind/react';
import React from 'react';
import 'react-quill/dist/quill.snow.css';

const Contact = () => {
      const [open, setOpen] = React.useState(false);
      //  const [value, setValue] = React.useState('');
      const TABLE_HEAD = ["Name", "Email", "Image", "PhoneNumber", "Actions"];
      const TABLE_ROWS = [
        {
          Name: "Sample Product",
          Email: "Something@.com",
          Image: "https://example.com/sample-image.jpg",
          PhoneNumber: "1234567890",
          Actions: "View | Edit | Delete",
        },
        {
          Name: "Sample Product",
          Email: "Something@.com",
          Image: "https://example.com/sample-image.jpg",
          PhoneNumber: "1234567890",
          Actions: "View | Edit | Delete",
        },
      ];
      // handleOpen
      const handleOpen = () => setOpen(!open);  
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
          {TABLE_ROWS.map(({ Name, Email, PhoneNumber }, index) => {
            const isLast = index === TABLE_ROWS.length - 1;
            const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50 text-center";
 
            return (
              <tr key={Name}>
                <td className={classes}>
                  <Typography
                    variant="h5"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {Name}
                  </Typography>
                </td>
                <td className={classes}>
                  <Typography
                    variant="h5"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {Email}
                  </Typography>
                </td>

                <td className={classes}>
                  <div className='flex items-center gap-x-3 justify-center'>
                    <img src={"https://images.pexels.com/photos/1133957/pexels-photo-1133957.jpeg?auto=compress&cs=tinysrgb&w=600"} alt="Missing" className='w-10 h-10 rounded-full object-cover'/>
                  </div>
                </td>
                <td className={classes}>
                  <Typography
                    variant="h5"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {PhoneNumber}
                  </Typography>
                </td>
                <td className={classes}>
                  <div className='flex items-center gap-x-3 justify-center'>
                    <Button color='red'>Delete</Button>
                    <Button color='green' onClick={handleOpen}>View</Button>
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
              {/* <!-- component --> */}
<div className="flex flex-col items-center">
  {/* <!-- Single Avatar Component --> */}
  <div className="flex items-center gap-4">
    <img
      src="https://dub.sh/TdSBP0D"
      alt="avatar"
      className="inline-block object-cover object-center w-11 h-11 rounded-md"
    />
    <div>
      <p className="font-sans antialiased text-base text-current">Tania Andrew</p>
      <small className="font-sans antialiased text-sm text-stone-600">Web Developer</small>
    </div>
  </div>

  {/* <!-- Centered Note --> */}
  <p className="text-center mt-4 text-sm text-gray-700">
    Inspired by 
    <a
      href="https://www.creative-tim.com/david-ui/docs/html/avatar"
      className="text-blue-600 hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      David UI
    </a>
    Framework
  </p>
</div>
              </>
        
        </DialogBody>
        <DialogFooter>
          <Button
            variant="gradient"
            color="red"
            onClick={handleOpen}
            className="mr-1"
          >
            <span>Cancel</span>
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  )
}

export default Contact
