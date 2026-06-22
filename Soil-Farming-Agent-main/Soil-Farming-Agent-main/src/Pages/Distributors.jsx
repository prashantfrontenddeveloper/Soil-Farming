import { useContext } from "react";
import Container from "../components/container";
import { Context } from "../Context/Context";
import DisCard from "../components/DisCard";


function Distributors(params) {
  const { DistributorsData } = useContext(Context);
  return (
    <>
      <Container className="bg-[url('https://i.pinimg.com/736x/7c/73/a1/7c73a1e65811aca8116cdbd3a3bfa274.jpg')] bg-no-repeat bg-cover bg-center flex flex-wrap justify-center items-center gap-6">
        {DistributorsData.map((item, id) => (
          <DisCard
            key={id}
            name={item.name}
            companyName={item.companyName}
            workLocation={item.workLocation}
            phoneNumber={item.phoneNumber}
            emailAddress={item.emailAddress}
          />
        ))}
      </Container>
    </>
  );
}

export default Distributors;
