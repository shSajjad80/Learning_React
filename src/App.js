import SkillSection from "./SkillSection";
import "./App.css";

function App() {
  // // const a = 10;
  // const sajjadSkills = ["js", "c++", "html", "css"];
  // const tanvirSkills = ["pyhton", "djongo", "mysql", "rest api"];
  // const tausifSkills = ["python", "pandas", "Ai", "LLM"];

  return (
    <div className="App">
      <SkillSection skills={sajjadSkills} name="sajjad" />
      <SkillSection skills={tausifSkills} name="tausif" />

      <SkillSection skills={tanvirSkills} name="tanvir" />

      {/*<div className="sajjadskills">
        <h2>Sajjad Skill </h2>
        <ul>
          {sajjadSkills.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </div>
      <hr></hr>

      <div className="tanvirskills">
        <h2>tanvir Skill </h2>
        <ul>
          {tanvirSkills.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </div>
      <hr></hr>

      <div className="skills">
        <h2>tausif Skill </h2>
        <ul>
          {tausifSkills.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </div> */}
    </div>
  );
}

export default App;
