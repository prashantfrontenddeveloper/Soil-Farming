import { useContext } from "react";
import Card from "../components/Card";
import Container from "../components/container";
import { Context } from "../Context/Context";


function Soil(params) {

    const { soilsData } = useContext(Context);
  return (
    <>
      <Container className="bg-[url('https://i.pinimg.com/736x/d9/17/bb/d917bb7192febaaed21fc7dfc2c2ad29.jpg')] bg-no-repeat bg-cover bg-center flex flex-wrap justify-center items-center gap-6">
        {soilsData.map((item, id) => (
          <Card
          key={id}
            soilId={item.id}
            category={item.category}
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
          />
        ))}

      </Container>
    </>
  );
}

export default Soil;
