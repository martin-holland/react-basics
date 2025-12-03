import Button from "@mui/material/Button";
import CardMUI from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import { useNavigate } from "react-router";
import styles from "./Card.module.css";
import CustomButton from "./CustomButton";

const Card = ({
  name = "Example Name",
  title,
  age,
  isFavourite,
  toggleFavourite,
  id,
  handleDelete,
}) => {
  console.log("Card props - ID:", id, "Name:", name);

  const navigate = useNavigate();

  return (
    <CardMUI>
      <CardActions>
        <CustomButton variant="outlined" onClick={() => toggleFavourite(id)}>
          Toggle Favourite
        </CustomButton>
        <Button variant="outlined" onClick={() => handleDelete(id)}>
          Delete
        </Button>
      </CardActions>
      <CardContent>
        <Typography variant="h6" className={styles.name}>
          {name}
        </Typography>
        <Typography variant="h6" className={styles.title}>
          Title: {title}
        </Typography>
        <Typography variant="h6" className={styles.age}>
          Age: {age}
        </Typography>
        <Typography variant="h6" className={styles.favourite}>
          {isFavourite && <span>❤️</span>}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          variant="contained"
          onClick={() => navigate(`/employees/${id}`)}
        >
          View Employee
        </Button>
      </CardActions>
    </CardMUI>
  );
};

Card.propTypes = {
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  isFavourite: PropTypes.bool,
  id: PropTypes.string.isRequired,
  handleDelete: PropTypes.func.isRequired,
  toggleFavourite: PropTypes.func.isRequired,
};

export default Card;
