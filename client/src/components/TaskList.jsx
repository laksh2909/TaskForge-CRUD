import { useContext } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { DarkModeContext } from '../context/DarkModeContext';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onEdit, onDelete, onTagClick, onReorderTasks }) {
  const { isDarkMode } = useContext(DarkModeContext);

  const handleDragEnd = (result) => {
    const { source, destination } = result;

    // If dropped outside a valid drop zone
    if (!destination) {
      return;
    }

    // If dropped in the same position
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Call the parent handler with reordered tasks
    const reorderedTasks = Array.from(tasks);
    const [movedTask] = reorderedTasks.splice(source.index, 1);
    reorderedTasks.splice(destination.index, 0, movedTask);

    onReorderTasks(reorderedTasks);
  };

  if (tasks.length === 0) {
    return (
      <div className={`text-center py-12 px-6 rounded-lg ${
        isDarkMode ? 'bg-gray-700' : 'bg-gray-100'
      }`}>
        <div className="text-5xl mb-3">📭</div>
        <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          No tasks found. Create one to get started!
        </p>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="tasks-droppable" type="TASK">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`space-y-4 p-2 rounded-lg transition ${
              snapshot.isDraggingOver
                ? isDarkMode
                  ? 'bg-gray-700/50'
                  : 'bg-blue-100'
                : ''
            }`}
          >
            {tasks.map((task, index) => (
              <Draggable key={task._id} draggableId={task._id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`transition ${
                      snapshot.isDragging
                        ? isDarkMode
                          ? 'bg-gray-600 scale-105 shadow-2xl'
                          : 'bg-blue-50 scale-105 shadow-2xl'
                        : ''
                    }`}
                  >
                    <TaskItem
                      task={task}
                      onToggle={onToggle}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onTagClick={onTagClick}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
