import Button from "@mui/material/Button";

const CustomButton = ({ ...props }) => {
  return (
    <Button
      variant="contained"
      sx={{ margin: "5px", backgroundColor: "red" }}
      {...props}
    />
  );
};

export default CustomButton;
