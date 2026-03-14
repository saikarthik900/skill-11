import React, { useEffect, useState } from "react";

function UserList() {

const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {

fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json())
.then(data => {
setUsers(data);
setLoading(false);
})
.catch(() => {
setError("Error fetching users");
setLoading(false);
});

}, []);

if (loading) return <p>Loading...</p>;
if (error) return <p>{error}</p>;

return (

<div className="container">

<h2>Users API</h2>

<table>

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Phone</th>
</tr>
</thead>

<tbody>

{users.map(user => (
<tr key={user.id}>
<td>{user.id}</td>
<td>{user.name}</td>
<td>{user.email}</td>
<td>{user.phone}</td>
</tr>
))}

</tbody>

</table>

</div>

);

}

export default UserList;