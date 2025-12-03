import { useNavigate } from "react-router";
import CustomKideImage from "./CustomKideImage";

const About = () => {
  const navigate = useNavigate();
  const image =
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80";
  // const handleNavigate = () => {
  //   navigate("/"); // whatever route you want to navigate to
  // };

  return (
    <div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
        nesciunt, quam voluptate deserunt tenetur eius nisi fugit molestiae
        adipisci suscipit, facilis aliquid. Tempore sequi eum facilis illo quis
        et quaerat.
      </p>
      <button onClick={() => navigate("/")}>Return to Home</button>
      <div style={{ width: "100%", height: "500px" }}>
        <CustomKideImage image={image} />
      </div>
    </div>
  );
};

export default About;
