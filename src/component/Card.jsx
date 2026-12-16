import { useState } from "react";
import Modal from "./Modal";
//icons
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

function Card({ item, setTask }) {
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowedit] = useState(false);
  const [editTitle, setEditTitle] = useState(item.title);
  const [editDesc, setEditDesc] = useState(item.description);

  const handleEdit = () => {
    if(editTitle.trim() === "") {
      return
    }
    setTask(prev => prev.map((t) => t.id === item.id ? {...t, title: editTitle.trim(), description: editDesc.trim()} : t))

    setShowedit(false)
  };

  return (
    <li className="flex justify-between items-center border px-3 py-1 rounded-lg mb-2 border-gray-300">
      <div>
        <h2 className={item.completed ? "opacity-60 line-through" : ""}>{item.title}</h2>
        {item.description && (
          <p className="opacity-30 text-xs">{item.description}</p>
        )}
      </div>

      <div className="flex gap-1.5">
        <input
          type="checkbox"
          checked={item.completed}
          onChange={(e) =>
            setTask((prev) =>
              prev.map((t) =>
                t.id === item.id ? { ...t, completed: e.target.checked } : t,
              ),
            )
          }
        />
        <button onClick={() => {
          setShowedit(true)
          setEditTitle(item.title)         
          setEditDesc(item.description)
        } }>
          <MdEdit />
        </button>

        <button onClick={() => setShowDelete(true)}>
          <MdDelete />
        </button>
      </div>

      {showDelete && (
        <Modal onClose={() => setShowDelete(false)}>
          <p className="text-lg font-medium mb-4">Rostdan o'chirilsinmi?</p>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowDelete(false)}
              className="px-4 py-2 rounded-lg border border-gray-300"
            >
              Bekor qilish
            </button>
            <button
              onClick={() =>
                setTask((prev) => prev.filter((t) => t.id !== item.id))
              }
              className="px-4 py-2 rounded-lg bg-red-500 text-white"
            >
              O'chirish
            </button>
          </div>
        </Modal>
      )}

      {showEdit && (
        <Modal  onClose={() => setShowedit(false)}>
          <label>
            Sarlavha:
            <input
            onChange={(e) => setEditTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:border-blue-500"
              type="text"
              value={editTitle}
            />
          </label>

          <label>
            Amallar:
            <input
            onChange={(e) => setEditDesc(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-1 mb-3 focus:outline-none focus:border-blue-500"
              type="text"
              value={editDesc}
            />
          </label>

          <div className="flex justify-between">
            <button
              className="px-4 py-2 rounded-lg border border-gray-300"
              onClick={() => setShowedit(false)}
            >
              Bekor qilish
            </button>
            <button
              className="px-4 py-2 rounded-lg border border-gray-300"
              onClick={handleEdit}
            >
              Saqlash
            </button>
          </div>
        </Modal>
      )}
    </li>
  );
}

export default Card;
