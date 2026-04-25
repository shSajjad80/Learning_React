/*
const props {
   skills: ['js' ,.......]
   name : sajjad;
}

*/
const SkillSection = (props) => {
  console.log(props);
  return (
    <div className="skills">
      <h2>{props.name} Skills: </h2>
      <ul>
        {props.skills.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillSection;
