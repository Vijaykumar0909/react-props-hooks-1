const RestaurantCard = (props) => {
  //destructuring the props
  // const { resName, cuisine, rating } = props;

  const { resData } = props;
  //destructuring the above line
  const { name, cuisine, rating, costForTwo, deliveryTime, imageSrc } =
    resData?.data;

  return (
    <div className="res-card">
      <img className="res-card-image" src={imageSrc} />
      <div className="res-details">
        <h3>{name}</h3>
        <h3>{cuisine.join(", ")}</h3>
        <h3>{rating} stars</h3>
        <h3>{costForTwo / 100}</h3>
        <h3>{deliveryTime} minutes</h3>
      </div>
    </div>
  );
};


export default RestaurantCard;