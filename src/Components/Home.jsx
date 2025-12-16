import DeleteIcon from "@mui/icons-material/Delete";
import { Button } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import "../../src/App.css";
import Card from "../Components/Card.jsx";
import Form from "../Components/Form.jsx";
import useEmployees from "../hooks/useEmployees.js";
import TextWithCounter from "./TextWithCounter.jsx";
import ToggleButton from "./ToggleButton.jsx";

function Home() {
  const { employees, loading, error, fetchEmployees, handleDelete } =
    useEmployees();
  console.log("Employees: ", employees);

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    age: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleClick = () => {
    axios
      .post("https://demo-basics.onrender.com/employees", {
        id: String(employees.length + 1), //for form to work properly
        name: formData.name,
        title: formData.title,
        age: formData.age,
        isFavourite: false,
      })
      .then((response) => {
        // setEmployees([...employees, response.data]);
      });
  };

  const togleFavourite = (id) => {
    const updatedEmployees = employees.map((employee) => {
      if (employee.id && employee.isFavourite === undefined) {
        return { ...employee, isFavourite: false };
      } else if (employee.id === id) {
        return { ...employee, isFavourite: !employee.isFavourite };
      } else {
        return employee;
      }
    });
    // setEmployees(updatedEmployees);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="container">
        <Button
          variant="contained"
          sx={{ padding: "50px" }}
          startIcon={<DeleteIcon />}
        >
          {" "}
          Click me I'm from MUI
        </Button>
        {employees.map((employee) => {
          console.log(employee);
          let age = employee.age;
          age = age + 100;

          return (
            <Card
              key={employee.id}
              {...employee}
              togleFavourite={togleFavourite}
              handleDelete={handleDelete}
            />
          );
        })}

        <Form
          formData={formData}
          setFormData={setFormData}
          handleClick={handleClick}
        />
      </div>
      <ToggleButton />
      <TextWithCounter />
    </>
  );
}

export default Home;
