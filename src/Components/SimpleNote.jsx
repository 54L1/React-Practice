import {useState,useEffect} from 'react';

function Note (){
    const [content,setContent] = useState("");
    const [error,setError] = useState("");
    const [notes,setNotes] = useState(() => {
       try {

            return JSON.parse(localStorage.getItem("notes")) || [];
       }
       catch{
            return [];
       }

    });

    useEffect(() => {
        localStorage.setItem("notes",JSON.stringify(notes));
    },[notes]);

    function handleSubmit(e){
        e.preventDefault();
        if (content.trim() === ""){
            setError("Please Enter Note");
        }else{
            setError("");
            setNotes([
                ...notes,
                {
                    Id : Date.now(),
                    content : content
                }
            ]);

            setContent("");
        }
    }

    function Delete(id){

        const confirmDelete = window.confirm("Are you sure you want to delete this note?");

        if(!confirmDelete){
            return;
        }
        const editedNotes = notes.filter((note) => {
            return note.Id !== id;
        });
        setNotes(editedNotes);
    }

    return (
        <div>
            <h1>Note App</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type = "text"
                    placeholder = "Enter your note..."
                    value = {content}
                    onChange = {(e) => setContent(e.target.value)} />

                    <button type = "submit">Submit</button>

                    <h3>{error}</h3>
            </form>

            {notes.map((note) => (
                <div 
                    key = {note.Id}>
                    <h4>{note.content}</h4>
                    <button onClick = {() => Delete(note.Id)}>Delete</button>
                </div>
            ))}



        </div>
    );
}
export default Note;