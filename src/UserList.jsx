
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
          <th></th>
          <th></th>
          <th></th>
          <th colspan="6" class="table-success">address</th>
          <th></th>
          <th></th>
          <th colspan="3" class="table-warning">company</th>
        </tr>
        <tr className="User">
          <th>id</th>
          <th>name</th>
          <th>email</th>
          <th class="table-success">street</th>
          <th class="table-success">suite</th>
          <th class="table-success">city</th>
          <th class="table-success">zipcode</th>
          <th class="table-success">geo.lat</th>
          <th class="table-success">geo.lng</th>
          <th>phone</th>
          <th>website</th>
          <th class="table-warning">name</th>
          <th class="table-warning">catchPhrase</th>
          <th class="table-warning">bs</th>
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
