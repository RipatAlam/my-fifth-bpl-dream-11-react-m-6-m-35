import React, { useState } from "react";
import { FaFlag, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const Card = ({ player, setCoin, coin, setSelectedPlayers, selectedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleChoosePlayer = () => {
    let newCoin = coin - player.price;
    if (newCoin >= 0) {
      setCoin(newCoin);
    } else {
      toast.error("You don't have enough coins");
      return;
    }
    toast.success(`${player.playerName} is selected`)
    setIsSelected(true);
    setSelectedPlayers([...selectedPlayers, player]);
  };

  return (
    <div className="card bg-base-100 w-full shadow-sm">
      <figure>
        <img src={player.playerImage} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <FaUser></FaUser> {player.playerName}
        </h2>
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <FaFlag></FaFlag>
            <p>{player.playerCountry}</p>
          </div>

          <button>{player.playerType}</button>
        </div>

        <div className="divider"></div>

        <h2 className="text-2xl font-bold">({player.rating})</h2>
        <div className="flex justify-between gap-4 font-bold">
          <p>{player.battingStyle}</p>
          <p className="text-right">{player.bowlingStyle}</p>
        </div>
        <div className="card-actions justify-between items-center">
          <p className="font-semibold">${player.price}</p>
          <button
            onClick={
              handleChoosePlayer /*() => {setIsSelected(/*!isSelected true); setCoin(5);}*/
            }
            disabled={isSelected}
            className="btn"
          >
            {isSelected === true ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
