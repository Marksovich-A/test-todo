import Card from "./Card";



function Cards({task, setTask}) {
  return (
    <div className="mt-4">
      <ul>
        {task && task.map((item) => {
        return <Card key={item.id} item={item} setTask={setTask}/>
      })}
      </ul>
    </div>
  )
}

export default Cards