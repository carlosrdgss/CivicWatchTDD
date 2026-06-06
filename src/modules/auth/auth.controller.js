import * as authService from './auth.service.js';
import User from './user.model.js';

export const register = async (req, res) => {
  try {
    const result = await authService.register(req.body, User);
    res.status(201).json(result);
  } catch (error) { res.status(error.statusCode || 500).json({ error: error.message }); }
};
export const login = async (req, res) => {
  try {
    const result = await authService.login(req.body, User);
    req.session.user = result.user;
    res.status(200).json(result);
  } catch (error) { res.status(error.statusCode || 500).json({ error: error.message }); }
};
export const logout = (req, res) => req.session.destroy(() => res.status(200).json({ message: 'Logout realizado.' }));
