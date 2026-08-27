const { UserModel, BookModel } = require("../models");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find();

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No users found in the system",
      });
    }

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSingleUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found with the provided ID",
      });
    }

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.createNewUser = async (req, res) => {
  try {
    const { data } = req.body;

    if (!data) {
      return res.status(400).json({
        success: false,
        message: "Please provide user data to register",
      });
    }

    // Check duplicate email
    const existing = await UserModel.findOne({ email: data.email });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "User with this email already exists",
      });
    }

    await UserModel.create(data);
    const allUsers = await UserModel.find();

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: allUsers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = req.body;

    const updatedUser = await UserModel.findOneAndUpdate(
      { _id: id },
      data,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found to update",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User does not exist",
      });
    }

    // Check if user still holds an issued book
    if (user.issuedBook) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete user: They still have an unreturned issued book.",
      });
    }

    await UserModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSubscriptionDetailsById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const getDateInDays = (data = "") => {
      let date;
      if (data === "") {
        date = new Date();
      } else {
        date = new Date(data);
      }
      return Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
    };

    const subscriptionType = user.subscriptionType;
    const subscriptionDate = new Date(user.subscriptionDate);
    let subscriptionExpiration = new Date(subscriptionDate);

    if (subscriptionType === "Basic") {
      subscriptionExpiration.setDate(subscriptionExpiration.getDate() + 90);
    } else if (subscriptionType === "Standard") {
      subscriptionExpiration.setDate(subscriptionExpiration.getDate() + 180);
    } else if (subscriptionType === "Premium") {
      subscriptionExpiration.setDate(subscriptionExpiration.getDate() + 365);
    }

    const currentDateInDays = getDateInDays();
    const returnDateInDays = user.returnDate ? getDateInDays(user.returnDate) : 0;
    const subExpirationInDays = getDateInDays(subscriptionExpiration.toISOString());

    let fine = 0;
    let isExpired = subExpirationInDays < currentDateInDays;

    if (returnDateInDays < currentDateInDays && user.issuedBook) {
      const overdueDays = currentDateInDays - returnDateInDays;
      const ratePerDay = subscriptionType === "Premium" ? 20 : subscriptionType === "Standard" ? 50 : 100;
      fine = overdueDays * ratePerDay;
    }

    const responseData = {
      ...user._doc,
      subscriptionExpired: isExpired,
      daysLeftForExpiration: subExpirationInDays <= currentDateInDays ? 0 : subExpirationInDays - currentDateInDays,
      fine: fine > 0 ? `₹${fine}` : "No fine",
      subscriptionExpirationDate: subscriptionExpiration.toDateString(),
    };

    return res.status(200).json({
      success: true,
      data: responseData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
