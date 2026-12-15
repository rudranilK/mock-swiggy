import { useEffect, useState } from "react";
import { fetchResturantMenu } from "../service";
import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import { Link } from "react-router";
import useResturantMenu from "../utils/useResturantMenu";
import ResturantCategory, {
  isNestedCategory,
  withNestedItemCategory,
} from "./ResturantCategory";

//* 1. Displays empty menu (Shimmer UI) when data is empty
//* 2. calls fetchResturantMenu func to populate the state variable after 1st render
//* 3. Displays the actual Resturant Menu document with actual API data

//* 4. Step 2 is now exported to 'useResturantMenu' custom hook

const ResturantMenu = () => {
  const { resId } = useParams();

  //* To track which Resturant category to expand
  const [showIndex, setShowIndex] = useState(0);

  //* using our custom hook
  const resturantInfo = useResturantMenu(resId);

  if (!resturantInfo) return <Shimmer />;

  const { resturantDetails, menuCategories: categories } = resturantInfo;

  //* Get just resturant details
  const {
    name: resturantName,
    cuisines = [],
    costForTwoMessage,
  } = resturantDetails;

  console.log(categories);

  //* Higher order componment
  const NestedResturantCategory = withNestedItemCategory(ResturantCategory);

  return (
    <div className="text-center">
      <h1 className="font-bold my-6 text-2xl"> {resturantName} </h1>
      <p className="font-bold text-lg">
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>
      {
        //* Categories accordions
      }
      {categories.map((c, idx) => {
        //* Same args to be passsed to both the components
        const args = {
          key: c.card.card.categoryId,
          data: c.card.card,
          showItems: idx === showIndex ? true : false,
          updateYourIndex: (expand) => {
            //* If the child wants to close the expansion, it will pass false to it.
            expand ? setShowIndex(idx) : setShowIndex(-1);
          },
        };

        //* Decides which ResturantCategory to display
        return isNestedCategory(c.card.card) ? (
          <NestedResturantCategory
            //* Used args instead of passing 1 by 1
            // key={c.card.card.categoryId}
            // data={c.card.card}
            // showItems={idx === showIndex ? true : false}
            {...args}
          />
        ) : (
          <ResturantCategory
            //* Used args instead of passing 1 by 1
            // key={c.card.card.categoryId}
            // data={c.card.card}
            // showItems={idx === showIndex ? true : false}
            {...args}
          />
        );
      })}
    </div>
  );
};

export default ResturantMenu;
