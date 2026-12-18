const express = require("express");
const authorizeRoles = require("../middleware/roleMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const Employee = require("../models/Employee");

const router = express.Router();

router.use(authMiddleware);

// GET EMPLOYEES
router.get("/", async (req, res) => {
  try {
    const {
      search = "",
      department = "",
      status = "",
      page = 1,
      limit = 5,
      sortBy = "createdAt",
      order = "desc"
    } = req.query;

    const filter = {};

    if (search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { email: { $regex: search.trim(), $options: "i" } },
        { position: { $regex: search.trim(), $options: "i" } }
      ];
    }

    if (department) {
      filter.department = department;
    }

    if (status) {
      filter.status = status;
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 5));
    const skip = (currentPage - 1) * pageLimit;

    const allowedSortFields = [
      "name",
      "email",
      "department",
      "position",
      "status",
      "createdAt"
    ];

    const safeSortBy = allowedSortFields.includes(sortBy)
      ? sortBy
      : "createdAt";

    const safeOrder = order === "asc" ? 1 : -1;

    const sortOptions = {};
    sortOptions[safeSortBy] = safeOrder;
    sortOptions._id = 1;

    const totalEmployees = await Employee.countDocuments(filter);

    const activeEmployees = await Employee.countDocuments({
      status: "Active"
    });

    const inactiveEmployees = await Employee.countDocuments({
      status: "Inactive"
    });

    const employees = await Employee.find(filter)
      .sort(sortOptions)
      .collation({ locale: "en", strength: 2 })
      .skip(skip)
      .limit(pageLimit);

    res.status(200).json({
      success: true,
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      currentPage,
      totalPages: Math.ceil(totalEmployees / pageLimit),
      sortBy: safeSortBy,
      order: safeOrder === 1 ? "asc" : "desc",
      employees
    });

  } catch (error) {
    console.error("GET EMPLOYEES ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch employees"
    });
  }
});

// ADD EMPLOYEE
router.post("/", authorizeRoles("admin"), async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const savedEmployee = await employee.save();

    res.status(201).json({
      success: true,
      message: "Employee added successfully",
      employee: savedEmployee
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Employee email already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    console.error("ADD EMPLOYEE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// UPDATE EMPLOYEE
router.put("/:id", authorizeRoles("admin"), async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      employee: updatedEmployee
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Employee email already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID"
      });
    }

    console.error("UPDATE EMPLOYEE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// DELETE EMPLOYEE
router.delete("/:id", authorizeRoles("admin"), async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(
      req.params.id
    );

    if (!deletedEmployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      employee: deletedEmployee
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID"
      });
    }

    console.error("DELETE EMPLOYEE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

module.exports = router;