import TeamMember from "./TeamMemeber";
function App() {
    const teamData = [
        { id: 1, name: "Viswanand", role: "Frontend Developer" },
        { id: 2, name: "Rajiv", role: "UI / UX Designer" },
        { id: 3, name: "Rishi", role: "Project Manager" }
    ];

    return (
        <div style={{}}>
          <h1 style={{margin: "0 auto",textAlign : "center"}}>Our Team</h1>
          <div style={{ padding: '20px', display: "flex",gap: "10px",justifyContent:"center" }}>
            
            {teamData.map((member) => (
                <TeamMember 
                    key={member.id}
                    name={member.name}
                    role={member.role}
                />
            ))} 
          </div>
        </div>
        
    );
}

export default App;
