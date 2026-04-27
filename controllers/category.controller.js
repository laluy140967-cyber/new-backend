import { Category } from "../models/category.model.js";

// CREATE
export const createCategory = async (req, res) => {
  try {
    const { name, description, image, isActive, priority } = req.body;

    if (!name || !image) {
      return res.status(400).json({
        message: "Name and image URL are required",
      });
    }

    const category = new Category({
      name,
      description,
      image,
      isActive,
      priority,
      createdBy: "admin",
    });

    await category.save();

    res.status(201).json({
      message: "Category created successfully",
      data: category,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL (with sorting)
export const getCategory = async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ priority: -1, createdAt: -1 });

    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET SINGLE
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const updateData = { ...req.body };

    // regenerate slug if name updated
    if (name) {
      updateData.slug = name.toLowerCase().replace(/\s+/g, "-");
    }

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({
      message: "Category updated",
      data: category,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};