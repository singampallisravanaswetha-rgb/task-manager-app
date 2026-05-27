const express = require("express");

const Task = require("../models/Task");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", async (req, res) => {

  try {

    const task = await Task.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.status(201).json(task);

  } catch (error) {

    res.status(500).json(error.message);

  }
});

router.get("/", async (req, res) => {

  try {

    const tasks = await Task.find({
      createdBy: req.user.id,
    });

    res.json(tasks);

  } catch (error) {

    res.status(500).json(error.message);

  }
});

router.put("/:id", async (req, res) => {

  try {

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(task);

  } catch (error) {

    res.status(500).json(error.message);

  }
});

router.delete("/:id", async (req, res) => {

  try {

    await Task.findByIdAndDelete(req.params.id);

    res.json("Task Deleted");

  } catch (error) {

    res.status(500).json(error.message);

  }
});

module.exports = router;