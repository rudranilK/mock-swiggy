import ResturantCard, { withPromotedLabel } from "./ResturantCard";
import Shimmer from "./Shimmer";
import { fetchTopResturants, fetchAllResturants } from "../service";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";

//* Body Functional Component

//* 1. Displays N * ResturantCard (Shimmer UI) when data is empty
//* 2. calls fetchAllResturants function to populate the state variable after 1st render
//* 3. Displays N * ResturantCard components with actual API data

const Body = () => {
  //* STEP 1.0: register the useState hook & state variable for resturant data - source of truth
  const [resturants, setResturant] = useState([]);
  //* STEP 1.1: register the useState hook & state variable for filtered resturant data - this is displayed
  const [filteredResturants, setFilteredResturant] = useState([]);

  //* STEP 1.2: register the useState hook & state variable for Search Filter
  const [searchText, setSearchText] = useState("");

  //* STEP 1.3: Get user's online status
  const userIsOnline = useOnlineStatus();

  //* Hook - runs after this 'Body' component is rendered
  useEffect(() => {
    populateData();
    //* STEP 3 : once Body component is initially rendered ( returns Shimmer Component ) call useEffect callback
    //* Since, dependency array is empty - this useEffect hook only runs on the initial mount
  }, []);

  async function populateData() {
    //* Fetch all resturant data
    const allRes = await fetchAllResturants();

    //* 1. Update the resturant list( Source of data) after API success
    setResturant(allRes);

    //* 2. Update the filtered resturant list( Display List)
    setFilteredResturant(allRes);
  }

  //* STEP 2.0 : USER is OFFLINE - Show message
  if (!userIsOnline) {
    return <h3>Looks like you are offline :(</h3>;
  }

  //* STEP 2 : Render Shimmer UI when no data
  //* Shimmer UI - on initial render
  if (resturants.length < 1) {
    return <Shimmer />;
  }

  //* Higher order componment
  const ResturantCardPromoted = withPromotedLabel(ResturantCard);

  return (
    <div className="body">
      <div className="filter flex">
        {
          //* Search Box Section
        }
        <div className="search m-4 p-4">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText} // The state variable's value will show up in the Search box
            onChange={(event) => {
              setSearchText(event.target.value);
              // So, since this state variable is inside Body component,
              // On Every key press inside this input box this onChange's callback will fire
              // updating the value of searchText state variable, which will be shown in the input box
              // So, 2 things happen simultaniously.
            }}
          ></input>
          <button
            className="px-4 py-2 bg-green-100 m-4 rounded-xl"
            onClick={() => {
              // Filtering the resturants based on the search text
              const filteredRes = resturants.filter((res) =>
                res?.info?.name?.toLowerCase().includes(searchText),
              );

              setFilteredResturant(filteredRes);
              //* Set the filtered resturants to display
            }}
          >
            Search
          </button>
        </div>

        {
          //* Top rated resturants Filter Section
        }
        <div className="search m-3 p-3 flex items-center">
          <button
            className="px-4 py-2 rounded-xl bg-gray-200"
            onClick={() => {
              const updatedList = fetchTopResturants(resturants); //* sending all res data instead of a 2nd API call

              //*  Re-Render the list of resturants ( Since filtered resturants are being rendered, we update that )
              setFilteredResturant(updatedList);
              console.log(`Resturant List : `, updatedList);
            }}
          >
            Top Rated Resturants
          </button>
        </div>
      </div>

      {
        //* Resturant List/Card Section
      }

      <div className="flex flex-wrap">
        {filteredResturants.map((el) => {
          const { info: resturant } = el;

          return (
            <Link to={`resturant/${resturant?.id}`} key={resturant?.id ?? 0}>
              {resturant.isPromoted ? (
                <ResturantCardPromoted data={resturant} />
              ) : (
                <ResturantCard data={resturant} />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;
