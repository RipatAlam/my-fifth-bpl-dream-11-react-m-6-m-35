import React, { use, useState } from "react";
import AvailablePlayers from "../../AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers/SelectedPlayers";

const Players = ({ playerPromise, setCoin, coin }) => {
  //console.log(playerPromise);
  const players = use(playerPromise);
  //console.log(data);

  const [selectedType, setSelectedType] = useState("Available");

  const [selectedPlayers, setSelectedPlayers] = useState([]);

  return (
    <div className="container mx-auto my-15">
      <div className="flex justify-between gap-4 items-center mb-5">
        {selectedType === "Available" ? (
          <h2 className="text-3xl font-bold">Available Players</h2>
        ) : (
          <h2 className="text-3xl font-bold">
            Selected Players ({selectedPlayers.length}/{players.length})
          </h2>
        )}

        <div>
          <button
            onClick={() => setSelectedType("Available")}
            className={`btn ${selectedType === "Available" ? "bg-[#E7FE29]" : ""} rounded-r-none rounded-l-xl`}
          >
            Available
          </button>
          <button
            onClick={() => setSelectedType("Selected")}
            className={`btn ${selectedType === "Selected" ? "bg-[#E7FE29]" : ""} btn rounded-l-none rounded-r-xl`}
          >
            Selected ({selectedPlayers.length})
          </button>
        </div>
      </div>

      {selectedType === "Available" ? (
        <AvailablePlayers
          players={players}
          setCoin={setCoin}
          coin={coin}
          setSelectedPlayers={setSelectedPlayers}
          selectedPlayers={selectedPlayers}
        ></AvailablePlayers>
      ) : (
        <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin}></SelectedPlayers>
      )}
    </div>
  );
};

export default Players;
