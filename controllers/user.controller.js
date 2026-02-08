import UserModel from '../models/user.model.js';

export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    if (users.length <= 0){
      return res.status(404).json({
        status: "failed",
        message: "No users found"
      });
    }
    res.status(200).json({
      status: "success",
      count: users.length,
      data: {user: users}
    });
  } catch (error) {
    console.log("Error fetching users:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const createUser = async (req, res) => {
  try {
    const {email} = req.body;
    const existingUser = await UserModel.findOne({email});
    if (existingUser){
      return res.status(400).json({
        status: "failed",
        message: "Email already exists"
      });
    }
    const user = await UserModel.create(req.body);
    res.status(201).json({
      status: "success",
      data: {user}
    });
  } catch (error) {
    console.log("Error fetching users:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUser = await UserModel.findById(id);

    if (!currentUser) {
      return res.status(404).json({
        status: "failed",
        message: "User not found"
      });
    }
    const savedUser = await UserModel.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({
      status: "success",
      data: { user: savedUser }
    });

  } catch (error) {
    console.log("Error creating user:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUser = await UserModel.findById(id);

    if (!currentUser) {
      return res.status(404).json({
        status: "failed",
        message: "User not found"
      });
    }
    await UserModel.findByIdAndDelete(id);
    res.status(200).json({
      status: "success",
      message: "User deleted successfully"
    });
  } catch (error) {
    console.log("Error creating user:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}