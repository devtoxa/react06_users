
import './UserList.css'
import User from './User'
import { useEffect } from "react"
import { useState } from "react"
// import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';


function UserList() {
  const [users, setUsers] = useState([])
  const [isLoading, setLoading] = useState(true)
  const getUsers = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await response.json()
      // const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setLoading(false)
      setUsers(data)
    } catch (error) {
      console.error('데이터를 가져오는데 실패했습니다.', error);
    }
  }
  useEffect(() => {
    getUsers()
  }, [])
  return (
    <div>
      {isLoading ? (
        <div>
          <span>로딩중...</span>
        </div>
      ) : (
        <table className="UserList table table-striped-columns">
          <thead className="table-primary text-white">
            <tr className="User">
              <th></th>
              <th></th>
              <th></th>
              <th colSpan="6" className="table-success">address</th>
              <th></th>
              <th></th>
              <th colSpan="3" className="table-warning">company</th>
            </tr>
            <tr className="User">
              <th>id</th>
              <th>name</th>
              <th>email</th>
              <th className="table-success">street</th>
              <th className="table-success">suite</th>
              <th className="table-success">city</th>
              <th className="table-success">zipcode</th>
              <th className="table-success">lat</th>
              <th className="table-success">lng</th>
              <th>phone</th>
              <th>website</th>
              <th className="table-warning">name</th>
              <th className="table-warning">catchPhrase</th>
              <th className="table-warning">bs</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => {
              return (
                <User key={i} {...user} />
              )
            })}
          </tbody>
        </table>
      )
      }
    </div>
  )
}

export default UserList
