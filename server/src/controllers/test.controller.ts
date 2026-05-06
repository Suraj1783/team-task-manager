import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getUsers = async (
  _req: Request,
  res: Response
) => {
  const users = await prisma.user.findMany();

  return res.json({
    success: true,
    data: users,
  });
};