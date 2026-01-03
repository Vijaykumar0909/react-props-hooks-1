import RestaurantCard from "./RestaurantCard";
import { useState } from "react";
import resList from "../utils/mockData";

const Body = () => {
  //local state variable - super powerful variable in react
  const [listOfRestaurants, setListOfRestaurants] = useState(resList);
  return (
    <div className="body-container">
      <button
        className="filtered-btn"
        onClick={() => {
          const filteredList = listOfRestaurants.filter(
            (res) => res.data.rating > 4
          );
          console.log(filteredList);
          setListOfRestaurants(filteredList);
        }}
      >
        Filter Top Restaurants
      </button>
      <div className="res-container">
        {listOfRestaurants.map((restaurant) => {
          return (
            <RestaurantCard 
              key={restaurant.data.id} 
              resData={restaurant} 
            />
          );
        })}
      </div>
    </div>
  );
};

export default Body;
