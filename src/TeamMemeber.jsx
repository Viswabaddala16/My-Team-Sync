const TeamMember = function (props) { 
    
    return (
        <div style={{ border: '2px solid #f50a0aff', padding: "10px", margin: "10px", borderRadius: "8px",backgroundColor:"lightgreen"}}>
            <h3>{props.name}</h3>
            <p><strong>Role:</strong> {props.role}</p>
        </div>
    );
};

export default TeamMember;