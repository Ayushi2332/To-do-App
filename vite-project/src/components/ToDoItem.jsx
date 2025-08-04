import React from 'react';
import { AiOutlineDelete } from 'react-icons/ai';
import { BsCheckLg } from 'react-icons/bs';

function ToDoItem({ item, index, isCompleted, onDelete, onComplete }) {
  return (
    <div className="todo-list-item">
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {isCompleted && <p><small>Completed on: {item.CompletedOn}</small></p>}
      </div>
      <div>
        <AiOutlineDelete
          className="icon"
          title="Delete"
          onClick={() => onDelete(index)}
        />
        {!isCompleted && (
          <BsCheckLg
            className="check-icon"
            title="Mark as Completed"
            onClick={() => onComplete(index)}
          />
        )}
      </div>
    </div>
  );
}

export default ToDoItem;
