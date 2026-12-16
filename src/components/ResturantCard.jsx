import { CDN_URL } from "../constants";

//* Body Components - Resturantcard
const ResturantCard = (props) => {
  const {
    id,
    name: resName,
    cuisines,
    avgRating: stars,
    sla,
    cloudinaryImageId: icon,
    costForTwo,
  } = props?.data;

  const { deliveryTime: eta } = sla;

  const isHttpsIcon = /^https?:\/\//i.test(icon);
  const resturantIcon = isHttpsIcon ? icon : `${CDN_URL}${icon}`;
  return (
    <div className="m-2 p-2 w-[250px] rounded-xl bg-gray-100 hover:bg-gray-400 ">
      <img className="rounded-lg" alt="res-logo" src={resturantIcon}></img>
      <h3 className="font-bold py-2 text-lg">{resName}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{stars} stars</h4>
      <h4>{costForTwo}</h4>
      <h4>{eta} mins</h4>
    </div>
  );
};

//* Inline CSS ( writting in a JS object) : NOT USED ANYMORE due to tailwind
const styleCard = {
  backgroundColor: "#f0f0f0",
};

export default ResturantCard;
