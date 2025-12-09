import { Button } from "@mui/material";
import { useState } from "react";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <Button variant="contained" onClick={handleToggle}>
      {isOn ? "On" : "Off"}
    </Button>
  );
};

export default ToggleButton;
