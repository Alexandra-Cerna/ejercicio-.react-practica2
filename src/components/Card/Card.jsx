import { List } from "../List/List"
import './Card.css'

const Card = ({users, clearList}) => {
    console.log(users)
    return (
        <div className="card">
            <h1>5 Birthday Today</h1>
            <List users={users} />
            <button onClick={clearList} className="list-button">Clear List</button>
        </div>
    )
}

export { Card }