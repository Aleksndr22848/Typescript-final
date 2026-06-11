import { Request, Response } from 'express';
import { User, SignResponse, CheckResponse, CreateResponse } from '../types';

class UserController {
  private users: User[] = [];

  sign = (req: Request, res: Response): void => {
    try {
      const { name } = req.body;

      if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'Имя обязательно и должно быть строкой' });
        return;
      }

      const trimmedName = name.trim();
      const existingUserIndex = this.users.findIndex(u => u.name === trimmedName);
      
      if (existingUserIndex !== -1) {
        const response: SignResponse = {
          index: existingUserIndex,
          message: `Имя "${trimmedName}" уже существует. Порядковый номер: ${existingUserIndex}`
        };
        res.json(response);
        return;
      }
      
      const newUser: User = {
        name: trimmedName,
        pets: [],
        colors: []
      };
      
      this.users.push(newUser);
      const newIndex = this.users.length - 1;

      const response: SignResponse = {
        index: newIndex,
        message: `Пользователь "${trimmedName}" добавлен. Порядковый номер: ${newIndex}`
      };
      
      res.json(response);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  check = (req: Request, res: Response): void => {
    try {
      const { name } = req.body;

      if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'Имя обязательно и должно быть строкой' });
        return;
      }

      const trimmedName = name.trim();
      const userIndex = this.users.findIndex(u => u.name === trimmedName);
      
      res.json({
        exists: userIndex !== -1,
        index: userIndex !== -1 ? userIndex : null
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  create = (req: Request, res: Response): void => {
    try {
      const { name, surname } = req.body;

      if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'Имя обязательно' });
        return;
      }

      if (!surname || typeof surname !== 'string' || surname.trim() === '') {
        res.status(400).json({ error: 'Фамилия обязательна' });
        return;
      }

      const trimmedName = name.trim();
      const trimmedSurname = surname.trim();
      const existingUserIndex = this.users.findIndex(u => u.name === trimmedName);
      
      if (existingUserIndex !== -1) {
        this.users[existingUserIndex].surname = trimmedSurname;
        res.json({
          user: this.users[existingUserIndex],
          message: `К пользователю "${trimmedName}" добавлена фамилия "${trimmedSurname}"`
        });
      } else {
        const newUser: User = {
          name: trimmedName,
          surname: trimmedSurname,
          pets: [],
          colors: []
        };
        this.users.push(newUser);
        res.json({
          user: newUser,
          message: `Создан новый пользователь "${trimmedName} ${trimmedSurname}"`
        });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  addPet = (req: Request, res: Response): void => {
    try {
      const { index, petName } = req.body;

      if (typeof index !== 'number' || index < 0 || index >= this.users.length) {
        res.status(404).json({ error: 'Пользователь не найден' });
        return;
      }

      if (!petName || typeof petName !== 'string' || petName.trim() === '') {
        res.status(400).json({ error: 'Название животного обязательно' });
        return;
      }

      this.users[index].pets.push(petName.trim());
      res.json({
        user: this.users[index],
        message: `Животное "${petName}" добавлено`
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };

  addColors = (req: Request, res: Response): void => {
    try {
      const { index, colors } = req.body;

      if (typeof index !== 'number' || index < 0 || index >= this.users.length) {
        res.status(404).json({ error: 'Пользователь не найден' });
        return;
      }

      if (!Array.isArray(colors) || colors.length === 0) {
        res.status(400).json({ error: 'Цвета обязательны' });
        return;
      }

      this.users[index].colors.push(...colors.map((c: string) => c.trim()));
      res.json({
        user: this.users[index],
        message: `Цвета [${colors.join(', ')}] добавлены`
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
  };
}

export default new UserController();