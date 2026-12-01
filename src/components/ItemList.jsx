import getImageUrl from "../utils/getImageUrl";

const ItemList = ({ items }) => {
  //   console.log(items);
  return (
    <div>
      {items.map((item) => {
        const { id, name, price, description, isVeg, imageId } = item.card.info;
        const imageUrl = getImageUrl(imageId);
        return (
          <div
            key={id}
            className="p-2 m-2 border-gray-300 border-b-1 text-left flex"
          >
            {/* Both DIV's are displayed in flex, 1 gets 912 width, other gets 3/12*/}
            {/* DIV 1 */}
            <div className="w-9/12">
              {/* DIV & P are displayed on top of eachother */}
              <div className="py-2">
                <span>{name}</span>
                <span>{isVeg ? " 🟢 " : " 🔴 "}</span>
                <span>
                  {" - "}
                  {"₹"}
                  {Math.floor(price / 100)}
                </span>
              </div>
              <p className="text-xs">{description}</p>
            </div>
            {/* DIV 2 */}
            <div className="w-3/12 p-4 relative">
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
                <button className="px-4 py-1 bg-white shadow-lg text-green-600 rounded-lg cursor-pointer">
                  ADD
                </button>
              </div>
              <img src={imageUrl} className="rounded-xl" />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
