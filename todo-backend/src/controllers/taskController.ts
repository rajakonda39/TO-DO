import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const taskController = {
  // Get all tasks
  getAllTasks: async (req: Request, res: Response) => {
    try {
      const tasks = await prisma.task.findMany({
        orderBy: { createdAt: 'desc' }
      });
      res.status(200).json({
        status: 'success',
        data: tasks
      });
    } catch (error) {
      console.error('Error fetching tasks:', error);
      res.status(500).json({ 
        status: 'error',
        message: 'Failed to fetch tasks' 
      });
    }
  },

  // Get single task by ID
  getTask: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const task = await prisma.task.findUnique({
        where: { id }
      });
      
      if (!task) {
        return res.status(404).json({ 
          status: 'error',
          message: 'Task not found' 
        });
      }
      
      res.status(200).json({
        status: 'success',
        data: task
      });
    } catch (error) {
      console.error('Error fetching task:', error);
      res.status(500).json({ 
        status: 'error',
        message: 'Failed to fetch task' 
      });
    }
  },

  // Create new task with description
  createTask: async (req: Request, res: Response) => {
    try {
      const { title, description, color = 'blue' } = req.body;
      
      // Basic validation
      if (!title || !title.trim()) {
        return res.status(400).json({ 
          status: 'error',
          message: 'Title is required' 
        });
      }

      const task = await prisma.task.create({
        data: {
          title: title.trim(),
          description: description?.trim() || null,
          color: color || 'blue'
        }
      });
      
      res.status(201).json({
        status: 'success',
        data: task
      });
    } catch (error) {
      console.error('Error creating task:', error);
      res.status(500).json({ 
        status: 'error',
        message: 'Failed to create task' 
      });
    }
  },

  // Update task with description
  updateTask: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { title, description, color, completed } = req.body;
      
      // Build update data object
      const updateData: any = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (color !== undefined) updateData.color = color;
      if (completed !== undefined) updateData.completed = completed;

      const task = await prisma.task.update({
        where: { id },
        data: updateData
      });
      
      res.status(200).json({
        status: 'success',
        data: task
      });
    } catch (error) {
      console.error('Error updating task:', error);
      res.status(500).json({ 
        status: 'error',
        message: 'Failed to update task' 
      });
    }
  },

  deleteTask: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      
      await prisma.task.delete({
        where: { id }
      });
      
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting task:', error);
      res.status(500).json({ 
        status: 'error',
        message: 'Failed to delete task' 
      });
    }
  }
};