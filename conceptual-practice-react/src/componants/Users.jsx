const Users = ({ man}) => {
  console.log(man);
  const { name, age, team } = man; 
  return (
    <div>
      <h1>Name: {name}   </h1>
      <p>Age: {age}  </p>
      <p>Team: {team}  </p>
    </div>
  );
};

export default Users;
