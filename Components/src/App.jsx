
import Components  from "./components"
import data from "./data"

export default function App() {
  return (
    <div className="contacts">
      {data.map((contact) => (
        <Components 
          img={contact.img}
          name={contact.name}
          contact={contact.contact}
          email={contact.email}
        />
      ))}
    </div>
  )
}