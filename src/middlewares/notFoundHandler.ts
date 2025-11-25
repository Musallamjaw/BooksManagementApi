import { NextFunction, Request, Response } from "express";

const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({ message: `404 - ${req.path} Not Found` });
};

export default notFoundHandler;
