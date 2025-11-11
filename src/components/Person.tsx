import type {PersonIn} from '../interface/PersonInterface'


const Person: React.FC<PersonIn> = ({name, age, gender, hobbies}) => {
  return (
    <div>
        <h3>Name: {name} | Gemder" {gender}</h3>
        <h3>Age: {age}</h3>
        <h3>Hobbies: {hobbies.join(", ")}</h3>



    </div>
  )
}

export default Person