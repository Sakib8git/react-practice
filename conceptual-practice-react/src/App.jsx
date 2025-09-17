import "./App.css";
import Users from "./componants/Users";

function App() {
  const person = {
    name: "Sakib",
    age: 24,
    team: "PH",
  };
  const person2 = {
    name: "Rakib",
    age: 42,
    team: "RH",
  };
  const person3 = {
    name: "Bodrul",
    age: 52,
    team: "bH",
  };
  return (
    <>
      <h1>Vite + React</h1>
      <Users man={person}></Users>
      <Users man={person2}></Users>
      <Users man={person3}></Users>
    </>
  );
}

export default App;
