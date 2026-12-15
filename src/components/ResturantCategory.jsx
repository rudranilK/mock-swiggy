import { useState } from "react";
import ItemList from "./ItemList";

//* Returns the resturantCategory Component - ItemCategory & NestedItemCategory
const ResturantCategory = ({
  data,
  showItems,
  updateYourIndex,
  isNestedItem = false,
}) => {
  const { title, itemCards: items } = data;

  //* Determine if it is expanded or not, from showItems config
  let isExpanded = showItems;

  const handleClick = () => {
    //* If expanded, collapse. If collapsed, expand
    isExpanded = !isExpanded;

    //* Update the parent component's showIndex state Variable
    updateYourIndex(isExpanded);
  };

  return (
    <div
      className={`w-6/12 mx-auto ${
        isNestedItem ? "mt-0 mb-4" : "my-4"
      } bg-gray-50 shadow-lg p-2`}
    >
      {/* Header */}
      <div
        className="flex justify-between cursor-pointer"
        onClick={handleClick}
      >
        <span
          className={
            isNestedItem ? "font-medium text-base" : "font-bold text-lg"
          }
        >
          {title} ({items.length})
        </span>
        <span>{"⬇"}</span>
      </div>
      {/* Accordian Body */}
      {showItems ? <ItemList items={items} /> : null}
    </div>
  );
};

export default ResturantCategory;

export const withNestedItemCategory = (ResturantCategory) => {
  return (props) => {
    const { categories, title } = props.data;

    return (
      <div>
        {/* Nested Category Header */}
        <div className="w-6/12 mx-auto mt-4 mb-1 bg-gray-50 p-2 text-left shadow-lg">
          <div className="font-bold text-lg">{title}</div>
        </div>

        {categories.map((c) => (
          <ResturantCategory
            key={c.categoryId}
            data={c}
            showItems={props.showItems}
            updateYourIndex={props.updateYourIndex}
            isNestedItem={true}
          />
        ))}
      </div>
    );
  };
};

export const isNestedCategory = (categoryItem) => {
  const type = categoryItem["@type"];
  return type.toLowerCase().includes("nesteditem") && categoryItem.categories;
};
