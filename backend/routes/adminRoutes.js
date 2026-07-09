const express = require("express");
const router = express.Router();
const { isAuth, isAdmin } = require("../config/auth");
const {
  registerAdmin,
  loginAdmin,
  forgetPassword,
  resetPassword,
  addStaff,
  getAllStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
  updatedStatus,
} = require("../controller/adminController");
const { passwordVerificationLimit } = require("../lib/email-sender/sender");

// Public routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.put("/forget-password", passwordVerificationLimit, forgetPassword);
router.put("/reset-password", resetPassword);

// Admin-only routes
router.post("/add", isAuth, isAdmin, addStaff);
router.get("/", isAuth, isAdmin, getAllStaff);
router.post("/:id", isAuth, isAdmin, getStaffById);
router.put("/:id", isAuth, isAdmin, updateStaff);
router.put("/update-status/:id", isAuth, isAdmin, updatedStatus);
router.delete("/:id", isAuth, isAdmin, deleteStaff);

module.exports = router;
