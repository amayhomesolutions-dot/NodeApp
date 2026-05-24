const pool = require("../config/db");

const getAllProperties = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM properties ORDER BY id DESC",
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM properties WHERE id = $1", [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const createProperty = async (req, res) => {
  try {
    const { title, description, location, price, type } = req.body;

    const result = await pool.query(
      `
      INSERT INTO properties
      (title, description, location, price, type)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [title, description, location, price, type],
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateProperty = async (req, res) => {
  try {
    const { title, description, location, price, type } = req.body;

    const result = await pool.query(
      `
      UPDATE properties
      SET
        title = $1,
        description = $2,
        location = $3,
        price = $4,
        type = $5
      WHERE id = $6
      RETURNING *
      `,
      [title, description, location, price, type, req.params.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM properties WHERE id = $1 RETURNING *",
      [req.params.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
};
