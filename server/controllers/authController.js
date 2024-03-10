import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Admin from "../models/adminModel.js";

export const loginAdmin = asyncHandler(async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({ error: "Incorrect email or password" });
    }

    if (!(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ error: "Incorrect email or password" });
    }

    const accessToken = jwt.sign(
      {
        user: {
          id: admin.id,
          username: admin.username,
          email: admin.email,
          role: admin.role,
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      user: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
      },
      accessToken: accessToken,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// export const loginAdmin = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;

//   const admin = await Admin.findOne({ email });

//   if (!admin) {
//     res.status(401);
//     throw new Error("User not-authorized!");
//   }

//   if (admin && (await bcrypt.compare(password, admin.password))) {
//     const accessToken = jwt.sign(
//       {
//         user: {
//           id: admin.id,
//           username: admin.username,
//           email: admin.email,
//           role: admin.role,
//         },
//       },
//       process.env.ACCESS_TOKEN_SECRET,
//       { expiresIn: "1d" }
//     );
//     res.status(200).json({
//       user: {
//         id: admin.id,
//         username: admin.username,
//         email: admin.email,
//       },
//       accessToken: accessToken,
//     });
//   } else {
//     res.status(401);
//     throw new Error("Admin not valid!");
//   }
// });

// get admin
export const currentAdmin = asyncHandler(async (req, res) => {
  try {
    // Return the current admin user from the request object
    res.json({ user: req.user });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// update profile
export const updateAdmin = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.params.id);
  const { username } = req.body;

  if (!admin) {
    res.status(401);
    throw new Error("User not-authorized!");
  }

  const updatedProfile = await Admin.findByIdAndUpdate(
    req.params.id,
    { username },
    { new: true }
  );
  res.status(200).json({
    id: updatedProfile.id,
    email: updatedProfile.email,
    username: updatedProfile.username,
  });
});

// update password
export const updatePassword = asyncHandler(async (req, res) => {
  const id = req.user.id;

  const admin = await Admin.findOne({ _id: id });

  if (!admin) {
    res.status(404);
    throw new Error("Admin not exist!");
  }

  const { oldPassword, newPassword, confirmPassword } = req.body;

  if (admin && (await bcrypt.compare(oldPassword, admin.password))) {
    // Validate new password
    if (newPassword !== confirmPassword) {
      return res
        .status(401)
        .json({ error: "New password and confirm password do not match" });
    }

    // Hash the new password
    try {
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await Admin.updateOne(
        {
          _id: id,
        },
        {
          $set: {
            password: hashedPassword,
          },
        }
      );

      res.status(200).json({ message: "Password updated!" });
    } catch (error) {
      console.log(error);
      res.status(403).json({ error: "Something went wrong!" });
      // res.send("Something went wrong!");
    }
  } else {
    res.status(401);
    throw new Error("Admin not valid!");
  }
});

// forgot password
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400);
    throw new Error("All fields are required!");
  }
  const admin = await Admin.findOne({ email });

  if (!admin) {
    res.status(404);
    throw new Error("Admin not exist!");
  }
  const secret = process.env.ACCESS_TOKEN_SECRET + admin.password;
  const token = jwt.sign(
    {
      user: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
      },
    },
    secret,
    { expiresIn: "15m" }
  );

  const link = `${process.env.API_URL}api/reset-password/${admin.id}/${token}`;
  console.log(link);
  res.json({
    message: "reset password link send on your email please check and verify!",
  });
});

// verify token
export const verifyToken = asyncHandler(async (req, res) => {
  const { id, token } = req.params;
  const admin = await Admin.findOne({ _id: id });

  if (!admin) {
    res.status(404);
    throw new Error("User not exist!");
  }

  const secret = process.env.ACCESS_TOKEN_SECRET + admin.password;

  const verify = jwt.verify(token, secret);

  res.render("index", { email: verify.admin.email, admin, token });
});

// reset password
export const resetPassword = asyncHandler(async (req, res) => {
  const { id, token } = req.params;
  const { password } = req.body;

  const admin = await Admin.findOne({ _id: id });

  if (!admin) {
    res.status(404);
    throw new Error("User not exist!");
  }

  const secret = process.env.ACCESS_TOKEN_SECRET + admin.password;
  try {
    const verify = jwt.verify(token, secret);
    const hashedPassword = await bcrypt.hash(password, 10);
    await Admin.updateOne(
      {
        _id: id,
      },
      {
        $set: {
          password: hashedPassword,
        },
      }
    );
    res.status(200).json({ message: "Password updated!" });
  } catch (error) {
    console.log(error);
    res.status(403).json({ error: "Something went wrong!" });
    // res.send("Something went wrong!");
  }
});
