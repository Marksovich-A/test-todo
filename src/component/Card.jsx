//icons
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

function Card({item, setTask}) {
  return (
    <li className= {`flex justify-between items-center ${item.completed ? "opacity-60 line-through" : ""}
    border px-3 py-1 rounded-lg mb-2 border-gray-300`}>
            <div>
              <h2 className="font-bold text-xl">{item.title}</h2>
              {item.description && <p className="opacity-30 text-xs">{item.description}</p>}
            </div>

            <div className="flex gap-1.5">
              <input
                type="checkbox"
                checked={item.completed}   
                onChange={(e) =>           
                  setTask(prev =>
                    prev.map(t =>
                      t.id === item.id                          
                        ? { ...t, completed: e.target.checked } 
                        : t                                     
                    )
                  )
                }
              />
              <button>
                <MdEdit />
              </button>
              <button>
                <MdDelete />
              </button>
            </div>
          </li>
  )
}

export default Card