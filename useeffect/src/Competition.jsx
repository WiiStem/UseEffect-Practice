import Team from "./Team";
function Competition({ competition }) {
  //console.log(competition.competitions[0]);

  const gameData = competition.competitions[0];
  const team1 = gameData.competitors[0];
  const team2 = gameData.competitors[1];
  return (
    <div style={{ display: "flex", fontSize: "32px" }}>
      <Team team={team1}></Team>
      <p>VS.</p>
      <Team team={team2}></Team>
    </div>
  );
}

export default Competition;
