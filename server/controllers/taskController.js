import Task from '../models/Task.js';

// GET all tasks
export const getAllTasks = async (req, res) => {
  try {
    const { tag, search, status, priority, sort } = req.query;
    const userId = req.userId; // From auth middleware
    
    let query = { userId }; // Filter by current user
    
    // Filter by tag if provided
    if (tag) {
      query.tags = { $in: [tag] };
    }
    
    // Search by title or description
    if (search) {
      const searchRegex = new RegExp(search, 'i'); // Case-insensitive
      query.$or = [
        { title: { $regex: searchRegex } },
        { description: { $regex: searchRegex } }
      ];
    }
    
    // Filter by status (completed/pending)
    if (status) {
      if (status === 'completed') {
        query.completed = true;
      } else if (status === 'pending') {
        query.completed = false;
      }
    }
    
    // Filter by priority
    if (priority) {
      query.priority = priority;
    }
    
    let tasks;
    
    // Sort options - using aggregation for complex priority sorting
    if (sort && (sort === 'priority-asc' || sort === 'priority-desc')) {
      // Use aggregation for custom priority ordering
      const priorityOrder = sort === 'priority-desc' 
        ? ['Urgent', 'High', 'Medium', 'Low']  // Urgent first
        : ['Low', 'Medium', 'High', 'Urgent']; // Low first
      
      tasks = await Task.aggregate([
        { $match: query },
        {
          $addFields: {
            priorityOrder: { $indexOfArray: [priorityOrder, '$priority'] }
          }
        },
        {
          $sort: sort === 'priority-desc' 
            ? { priorityOrder: 1, createdAt: -1 }
            : { priorityOrder: 1, createdAt: -1 }
        },
        {
          $project: { priorityOrder: 0 }
        }
      ]);
    } else {
      // Standard sorting
      let sortOptions = { createdAt: -1 }; // Default: newest first
      if (sort) {
        if (sort === 'date-asc') {
          sortOptions = { createdAt: 1 }; // Oldest first
        } else if (sort === 'date-desc') {
          sortOptions = { createdAt: -1 }; // Newest first
        } else if (sort === 'dueDate-asc') {
          sortOptions = { dueDate: 1 }; // Due soonest first
        } else if (sort === 'dueDate-desc') {
          sortOptions = { dueDate: -1 }; // Due last first
        }
      }
      
      tasks = await Task.find(query).sort(sortOptions);
    }
    
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks', error: error.message });
  }
};

// GET single task by ID
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.userId });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching task', error: error.message });
  }
};

// POST create new task
export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, tags, priority } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const newTask = new Task({
      userId: req.userId,
      title,
      description: description || '',
      dueDate: dueDate ? new Date(dueDate) : null,
      tags: Array.isArray(tags) ? tags.filter(t => t.trim()) : [],
      priority: priority || 'Medium'
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(500).json({ message: 'Error creating task', error: error.message });
  }
};

// PUT update task
export const updateTask = async (req, res) => {
  try {
    const { title, description, completed, dueDate, tags, priority } = req.body;
    
    const task = await Task.findOne({ _id: req.params.id, userId: req.userId });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;
    if (dueDate !== undefined) task.dueDate = dueDate ? new Date(dueDate) : null;
    if (tags !== undefined) task.tags = Array.isArray(tags) ? tags.filter(t => t.trim()) : [];
    if (priority !== undefined) task.priority = priority;

    const updatedTask = await task.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Error updating task', error: error.message });
  }
};

// DELETE task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ message: 'Task deleted successfully', task });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting task', error: error.message });
  }
};

// GET all unique tags with statistics
export const getAllTags = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    const tagStats = {};

    // Count tasks per tag
    tasks.forEach(task => {
      task.tags.forEach(tag => {
        if (!tagStats[tag]) {
          tagStats[tag] = {
            name: tag,
            total: 0,
            completed: 0
          };
        }
        tagStats[tag].total += 1;
        if (task.completed) {
          tagStats[tag].completed += 1;
        }
      });
    });

    const tagsArray = Object.values(tagStats).sort((a, b) => b.total - a.total);
    res.status(200).json(tagsArray);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tags', error: error.message });
  }
};

// GET analytics
export const getAnalytics = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // This week's tasks
    const now = new Date();
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);

    const thisWeekTasks = tasks.filter(t => {
      if (!t.dueDate) return false;
      const taskDate = new Date(t.dueDate);
      return taskDate >= weekStart && taskDate <= weekEnd;
    });

    // Upcoming tasks (next 7 days)
    const upcomingTasks = tasks.filter(t => {
      if (!t.dueDate || t.completed) return false;
      const taskDate = new Date(t.dueDate);
      return taskDate > now && taskDate <= weekEnd;
    }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    res.status(200).json({
      totalTasks,
      completedTasks,
      pendingTasks,
      completionPercentage,
      thisWeekTasks: thisWeekTasks.length,
      upcomingTasks: upcomingTasks.slice(0, 5) // Top 5 upcoming
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics', error: error.message });
  }
};
