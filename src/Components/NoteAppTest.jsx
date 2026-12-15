import { useState, useEffect } from 'react';




function Note() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [color, setColor] = useState("Colors");
    const [notes, setNotes] = useState(
        JSON.parse(localStorage.getItem("notes")) || []
    );

    useEffect(() => {
        return localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);


    function save() {
        if (title.trim() === "" || title.trim() < 2) {
            setError("Title Is Empty/ Title Must Be 2 Characters");
        } else if (content.trim() === "" || content.trim() < 2) {
            setError("Content Is Empty/ Content Must Be 2 Characters");
        } else if (color === "Colors") {
            setError("Select A Color");
        } else if (editId !== null) {
            setNotes(notes.map((note) =>
                note.Id === editId ? { ...note, title, content, color } : note
            ));

            setEditId(null);
            setError("");
            setTitle("");
            setContent("");
            setColor("Colors");

        }
        else {
            setError("");
            setNotes([
                ...notes,
                {
                    Id: Date.now(),
                    title: title,
                    content: content,
                    color: color
                }
            ]);


            setTitle("");
            setContent("");
            setColor("Colors");
        }
    }

    function edit(note) {
        setError("");
        setTitle(note.title);
        setContent(note.content);
        setColor(note.color);
        setEditId(note.Id);
    }

    function Delete(id) {
        const newNotes = notes.filter((note) => {
            return note.Id !== id;
        });
        setNotes(newNotes);

    }

    function cancelEdit() {
        setEditId(null);
        setError("");
        setTitle("");
        setContent("");
        setColor("Colors");
    }


    return (
        <div>
            <h1>Note App</h1>

            <h2>{editId !== null ? "Edit Your Note" : "Create Your Note"} </h2>

            <input
                type="text"
                placeholder="Enter Your Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Enter Your Note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <select
                value={color}
                onChange={(e) => setColor(e.target.value)}>
                <option>Colors</option>
                <option>Red</option>
                <option>Blue</option>
                <option>Green</option>
                <option>Brown</option>

            </select>

            <p>{error}</p>

            <button onClick={save}>{editId !== null ? "Update Note" : "Save Note"}</button>
            {editId !== null && (
                <button onClick={cancelEdit}>Cancel</button>
            )}

            {notes.map((note) => (
                <div
                    key={note.Id}>

                    <h2>{note.title}</h2>
                    <p>{note.content}</p>

                    <button onClick={() => edit(note)}>Edit Note</button>
                    <button onClick={() => Delete(note.Id)}>Delete Note</button>

                </div>
            ))}

        </div>
    );
}
export default Note;