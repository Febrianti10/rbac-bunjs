import { Request, Response, NextFunction } from 'express';
import pool from '../config/database';

export const checkPermission = (requiredPermission: string) => {
  return async (req: any, res: Response, next: NextFunction) => {
    const userId = req.session?.userId;
    if (!userId) return res.status(401).send('Unauthorized: Silakan login dulu');

    const [rows] = await pool.query(`
      SELECT p.name FROM users u
      JOIN roles r ON u.role_id = r.id
      JOIN role_permissions rp ON r.id = rp.role_id
      JOIN permissions p ON rp.permission_id = p.id
      WHERE u.id = ?
    `, [userId]);

    const permissions = (rows as any[]).map(row => row.name);
    if (permissions.includes(requiredPermission)) {
      next();
    } else {
      res.status(403).send('Forbidden: Anda tidak punya izin untuk aksi ini');
    }
  };
};
