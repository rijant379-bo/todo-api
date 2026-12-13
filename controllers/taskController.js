const mongoose = require("mongoose");
const Task = require("../models/Task");

const notFoundJson = (res) =>
  res.status(404).json({ error: "Task not found" });

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (err) { next(err); }
};

exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === "true";
    }
    res.status(200).json(await Task.find(filter));
  } catch (err) { next(err); }
};

exports.getTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFoundJson(res);
    const task = await Task.findById(req.params.id);
    if (!task) return notFoundJson(res);
    res.status(200).json(task);
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFoundJson(res);
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return notFoundJson(res);
    res.status(200).json(task);
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFoundJson(res);
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return notFoundJson(res);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) { next(err); }
};