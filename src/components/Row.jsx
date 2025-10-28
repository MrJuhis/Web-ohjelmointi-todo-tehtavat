export default function Row({item,deleteTask}) {
    return (
        <li>
            {item.description}
            <button className='delbutton' onClick={() =>
                deleteTask(item.id)}>Delete</button>
        </li>
    )
}