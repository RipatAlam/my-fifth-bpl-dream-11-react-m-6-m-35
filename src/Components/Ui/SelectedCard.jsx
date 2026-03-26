import React from "react";
import { FaUser } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const SelectedCard = ({ player, index, handleDeleteSelectedPlayer }) => {
  return (
    <div
      key={index}
      className="flex justify-between gap-6 items-center p-10 rounded-2xl border"
    >
      <div className="flex gap-4 items-center">
        <img
          className="h-[75px] w-auto rounded-md"
          src={player.playerImage}
          alt={player.playerName}
        />
        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <FaUser></FaUser>
            {player.playerName}
          </h2>
          <p>{player.playerType}</p>
        </div>
      </div>

      <button
        onClick={() => handleDeleteSelectedPlayer(player)}
        className="btn btn-circle btn-outline text-red-500"
      >
        <MdDelete></MdDelete>
      </button>
    </div>
  );
};

export default SelectedCard;
