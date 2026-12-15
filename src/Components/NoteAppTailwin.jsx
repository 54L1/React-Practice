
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
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    const noteColors = {
        "Sage Green": "#DCE8D5",
        "Dusty Rose": "#F0D8D8",
        "Lavender": "#E5DDF2",
        "Powder Blue": "#D9E8F0",
        "Butter Yellow": "#F5EBCB",
        "Peach": "#F5DFD0"
    };

    function save() {
        if (title.trim() === "" || title.trim().length < 2) {
            setError("Title Is Empty / Title Must Be 2 Characters");
        } else if (content.trim() === "" || content.trim().length < 2) {
            setError("Content Is Empty / Content Must Be 2 Characters");
        } else if (color === "Colors") {
            setError("Select A Color");
        } else if (editId !== null) {
            setNotes(notes.map((note) =>
                note.Id === editId
                    ? { ...note, title, content, color }
                    : note
            ));

            setEditId(null);
            setError("");
            setTitle("");
            setContent("");
            setColor("Colors");
        } else {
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
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) {
            return;
        }

        const newNotes = notes.filter((note) => note.Id !== id);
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
        <div className="min-h-screen bg-[#F7F4EF] px-4 py-10 text-[#49443F]">

            <h1 className="mb-8 text-center text-4xl font-bold tracking-wide text-[#75675C]">
                Note App
            </h1>

            {/* Note Form */}
            <div className="mx-auto mb-12 max-w-xl rounded-2xl border border-[#E8DED3] bg-[#FFFCF8] p-6 shadow-lg transition-all duration-300 hover:shadow-xl">

                <h2 className="mb-6 text-center text-2xl font-bold text-[#75675C]">
                    {editId !== null ? "Edit Your Note" : "Create Your Note"}
                </h2>

                <input
                    className="mb-4 w-full rounded-xl border border-[#DED4CA] bg-white p-3 outline-none transition-all duration-300 placeholder:text-[#AAA098] focus:border-[#91A58A] focus:ring-2 focus:ring-[#91A58A]/20"
                    type="text"
                    placeholder="Enter Your Title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value.toUpperCase())}
                />

                <textarea
                    className="mb-4 min-h-32 w-full resize-y rounded-xl border border-[#DED4CA] bg-white p-3 outline-none transition-all duration-300 placeholder:text-[#AAA098] focus:border-[#91A58A] focus:ring-2 focus:ring-[#91A58A]/20"
                    placeholder="Enter Your Note..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                {/* Aesthetic Color Selection */}
                <select
                    className="mb-4 w-full cursor-pointer rounded-xl border border-[#DED4CA] bg-white p-3 outline-none transition-all duration-300 focus:border-[#91A58A] focus:ring-2 focus:ring-[#91A58A]/20"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                >
                    <option value="Colors">Choose Aesthetic Color</option>
                    <option value="Sage Green">Sage Green</option>
                    <option value="Dusty Rose">Dusty Rose</option>
                    <option value="Lavender">Lavender</option>
                    <option value="Powder Blue">Powder Blue</option>
                    <option value="Butter Yellow">Butter Yellow</option>
                    <option value="Peach">Peach</option>
                </select>

                <p className="mb-3 text-center font-medium text-[#BD7770]">
                    {error}
                </p>

                {/* Form Buttons */}
                <div className="flex flex-wrap gap-3">

                    <button
                        className="flex-1 rounded-lg border-0 bg-[#8FA68A] px-4 py-2 text-sm font-medium text-white shadow-none outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#788F73] hover:shadow-md active:scale-95 focus:outline-none focus:ring-0"
                        onClick={save}
                    >
                        {editId !== null ? "Update Note" : "Save Note"}
                    </button>

                    {editId !== null && (
                        <button
                            className="rounded-lg border-0 bg-[#D8B9AE] px-4 py-2 text-sm font-medium text-[#59453E] shadow-none outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#CBA69A] hover:shadow-md active:scale-95 focus:outline-none focus:ring-0"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </button>
                    )}

                </div>
            </div>

            {/* Display Notes */}
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {notes.map((note) => (
                    <div
                        key={note.Id}
                        style={{
                            backgroundColor: noteColors[note.color] || "#FFFFFF"
                        }}
                        className="min-h-48 break-words rounded-2xl border border-white/50 p-5 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >

                        <h2 className="mb-3 text-xl font-bold text-[#49443F]">
                            {note.title}
                        </h2>

                        <p className="mb-6 whitespace-pre-wrap text-[#5E5751]">
                            {note.content}
                        </p>

                        <div className="flex flex-wrap gap-2">

                            <button
                                className="rounded-lg border-0 bg-[#A5A0C8] px-3 py-1.5 text-xs font-medium text-white shadow-none outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8983B2] hover:shadow-md active:scale-95 focus:outline-none focus:ring-0"
                                onClick={() => edit(note)}
                            >
                                Edit Note
                            </button>

                            <button
                                className="rounded-lg border-0 bg-[#D99A9A] px-3 py-1.5 text-xs font-medium text-white shadow-none outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C77F83] hover:shadow-md active:scale-95 focus:outline-none focus:ring-0"
                                onClick={() => Delete(note.Id)}
                            >
                                Delete Note
                            </button>

                        </div>
                    </div>
                ))}

            </div>

        </div>
    );
}

export default Note;
