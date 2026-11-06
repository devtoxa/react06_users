
import './UserList.css'
import User from './User'
import { useEffect } from "react"
import { useState } from "react"
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';


function UserList() {
  const [users, setUsers] = useState([])
  const getUsers = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data.slice(0, 20))
      // setLoading(false)
      // const firstObject = response.data[0]; 
      // console.log(firstObject);
    } catch (error) {
      console.error('데이터를 가져오는데 실패했습니다.', error);
    }
  }
  useEffect(() => {
    getUsers()
  }, [])
  return (

    <table className="UserList table table-striped-columns">
      <thead class="table-primary text-white">
        <tr className="User">
          <th>id</th>
          <th>name</th>
          <th>email</th>
          <th>address.street</th>
          <th>address.suite</th>
          <th>address.city</th>
          <th>address.zipcode</th>
          <th>address.geo.lat</th>
          <th>address.geo.lng</th>
          <th>phone</th>
          <th>website</th>
          <th>company.name</th>
          <th>company.catchPhrase</th>
          <th>company.bs</th>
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

export default UserList
