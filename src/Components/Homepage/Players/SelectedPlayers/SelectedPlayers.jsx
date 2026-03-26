import React from "react";

import SelectedCard from "../../../Ui/SelectedCard";

const SelectedPlayers = ({ selectedPlayers, setSelectedPlayers, setCoin, coin }) => {
  console.log(selectedPlayers);

  const handleDeleteSelectedPlayer = (player) => {

    console.log(player);
    const filteredPlayers = selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName !== player.playerName);
    //console.log(filteredPlayers, "filteredPlayers");
    setSelectedPlayers(filteredPlayers);
    let newCoin = coin + player.price;
    setCoin(newCoin);
  };


  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 space-y-2">
        {selectedPlayers.length === 0 ?
        <div className="h-[400px] flex flex-col justify-center gap-4 text-center border rounded-2xl">
            <h2 className="text-xl font-bold">No Player Selected Yet</h2>
            <p>Go to Available tab to select Players</p>
        </div>
        : selectedPlayers.map((player, index) => {
          return (
            <SelectedCard key={index} player={player} index={index} handleDeleteSelectedPlayer={handleDeleteSelectedPlayer}></SelectedCard>
          );
        })}
      </div>
    </div>
  );
};

export default SelectedPlayers;
