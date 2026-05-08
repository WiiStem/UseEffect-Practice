function Team({ team }) {
  console.log(team);
  const styles = {
    display: "flex",
    border: team.winner ? "1px solid red" : "none",
  };
  return (
    <div style={styles}>
      <p style={{ color: `#${team.team.color}`, fontSize: "24px" }}>
        {team.team.displayName}
      </p>
      <img src={team.team.logo} style={{ width: "50px" }} />
      {team.winner && <p style={{ color: "red", fontSize: "30px" }}>Winner</p>}
    </div>
  );
  if (!results || !results.events) return null;
  console.log(results.events[0].competitions[0]);
  return (
    <div>
      <img
        src={
          results?.events?.[0]?.competitions?.[0]?.competitors?.[0]?.team?.logo
        }
        alt={
          results?.events?.[0]?.competitions?.[0]?.competitors?.[0]?.team
            ?.displayName
        }
      />
      <div>
        <div>
          {
            results.events?.[0]?.competitions?.[0]?.competitors?.[0]?.team
              .displayName
          }
        </div>
        {results?.events?.[0]?.competitions?.[0]?.competitors[0]?.isWinner && (
          <div>Winner</div>
        )}
      </div>
    </div>
  );
}

export default Team;
