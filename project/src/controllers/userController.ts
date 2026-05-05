import { Request, Response } from 'express';
import { getAllUsers, createUser, deleteUser } from '../models/userModel';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

export const listUsers = async (req: Request, res: Response) => {
  const users = await getAllUsers();
  const [roles] = await pool.query<RowDataPacket[]>('SELECT * FROM roles');
  res.render('users/list', { title: 'User Management', users, roles });
};

export const storeUser = async (req: Request, res: Response) => {
  await createUser(req.body);
  res.redirect('/users');
};

export const removeUser = async (req: Request, res: Response) => {
  await deleteUser(parseInt(req.params.id));
  res.redirect('/users');
};
