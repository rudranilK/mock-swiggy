import getImageUrl from "../utils/getImageUrl";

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

  const resturantIcon = getImageUrl(icon);
  console.log(`data :`, JSON.stringify(props.data, null, 2));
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

//* Higher Order Component

export const withPromotedLabel = (ResturantCard) => {
  //* return a component/function that returns jsx
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        {
          //* returns the same Component it takes as an input, with some enhancements i.e. promoted label
          //* Have to pass the props down the chain to the actual component as well
        }
        {
          //* When we pass data={props}, react automatically wraps it in another data object
          //* so inside ResturantCard, we get it under props.data.data
          //* Hence, have to remove 1 level of nesting here with
          //* `<ResturantCard data={props.data} />` OR, `<ResturantCard {...props} />`
        }
        <ResturantCard {...props} />
      </div>
    );
  };
};
