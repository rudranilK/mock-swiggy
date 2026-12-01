import { useState } from "react";
import ItemList from "./ItemList";

//* Returns the resturantCategory Component - ItemCategory & NestedItemCategory
const ResturantCategory = (props) => {
  const [showItems, setShowItems] = useState(false);
  const { title, itemCards: items, categories } = props.data;

  const handleClick = () => {
    setShowItems(!showItems);
  };

  //   console.log(props.data);

  //* Contains both ItemCategory & NestedItemCategory types
  const type = props.data["@type"];
  const isNestedItemCategory =
    type.toLowerCase().includes("nesteditem") && categories;

  const itemCount = !isNestedItemCategory ? `(${items.length})` : "";

  return !isNestedItemCategory ? (
    //! Only show ItemCategory for top level
    <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-2 ">
      {/* Header */}
      <div
        className="flex justify-between cursor-pointer"
        onClick={handleClick}
      >
        <span className="font-bold text-lg">
          {title} {itemCount}
        </span>
        <span>{"⬇"}</span>
      </div>
      {/* Accordian Body */}
      {showItems ? <ItemList items={items} /> : null}
    </div>
  ) : null /*  //TODO: Use Higher Order component to show NestedItemCategory as well  */;
};

export default ResturantCategory;
