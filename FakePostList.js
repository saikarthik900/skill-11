import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {

const [posts, setPosts] = useState([]);
const [filter, setFilter] = useState("");

const fetchPosts = () => {

axios.get("https://dummyjson.com/posts")
.then(res => {
setPosts(res.data.posts);
});

};

useEffect(() => {
fetchPosts();
}, []);

const filteredPosts = filter
? posts.filter(post => post.userId === Number(filter))
: posts;

return (

<div className="container">

<h2>Fake API Posts</h2>

<select onChange={(e) => setFilter(e.target.value)}>

<option value="">All Users</option>
<option value="1">User 1</option>
<option value="2">User 2</option>
<option value="3">User 3</option>

</select>

<button onClick={fetchPosts}>Refresh</button>

<table>

<thead>
<tr>
<th>User ID</th>
<th>Title</th>
<th>Body</th>
</tr>
</thead>

<tbody>

{filteredPosts.map(post => (
<tr key={post.id}>
<td>{post.userId}</td>
<td>{post.title}</td>
<td>{post.body}</td>
</tr>
))}

</tbody>

</table>

</div>

);

}

export default FakePostList;