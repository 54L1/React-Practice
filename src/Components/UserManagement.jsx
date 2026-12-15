import { useState, useEffect } from 'react';


function UserManage() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [error, setError] = useState("");
    const [editId,setEditId] = useState(null);
    const [users, setUsers] = useState(() => {
        try{
           return  JSON.parse(localStorage.getItem("users")) || [];
        }
        catch{
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);


    function submit(e) {
        e.preventDefault();

        if (name.trim() === "") {
            setError("Name Is Required...");
        } else if (email === "") {
            setError("Email Is Required...");
        } else if (course.trim() === "") {
            setError("Course Is Required...");
        } else if (editId !== null){
            setUsers(users.map((user) => 
                user.Id === editId ? {...user,name,email,course} : user
            ));

            setEditId(null);
            setError("");
            setName("");
            setEmail("");
            setCourse("");
        }
        else {
            setError("");

            setUsers([
                ...users,
                {
                    Id: Date.now(),
                    name: name,
                    email: email,
                    course: course
                }
            ]);

            setName("");
            setEmail("");
            setCourse("");
        }
    }

    function edit(user) {
        setError("");
        setName(user.name);
        setEmail(user.email);
        setCourse(user.course);
        setEditId(user.Id);
    }

    function cancelEdit(){
        setEditId(null);
        setError("");
        setName("");
        setEmail("");
        setCourse("");
    }

    function Delete(id){
        const newUsers = users.filter((user) => {
            return  user.Id !== id;
        });
        setUsers(newUsers);

        if(editId === id){
            cancelEdit();
        }
    }


    return (

        <div>

            <form onSubmit={submit}>

                <h5>Name :</h5>
                <input
                    type="text"
                    placeholder="Enter Your Name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)} /><br /><br />

                <h5>Email :</h5>
                <input
                    type="email"
                    placeholder="Enter Your Email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} /> <br /><br />


                <h5>Cours :</h5>    
                <input
                    type="text"
                    placeholder="Enter Your Course..."
                    value={course}
                    onChange={(e) => setCourse(e.target.value)} />

                <button type="submit">{editId !== null ? "Update User" : "Add User"}</button>
                {editId !== null && (
                    <button onClick = {cancelEdit}>Cancel Edit</button>
                )}
                <h4>{error}</h4>
            </form>

            {users.map((user) => (
                <div
                    key={user.Id}>
                    <h2>{user.name}</h2>
                    <h4>{user.email}</h4>
                    <h4>{user.course}</h4>

                    <button onClick = {() => edit(user)}>Edit User</button>
                    <button onClick = {() => Delete(user.Id)}>Delete User</button>
                </div>
            ))}

        </div>


    );
}
export default UserManage;