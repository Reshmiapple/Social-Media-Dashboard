const User = require("../models/User");

exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalPosts = 128;
    const engagement = Math.floor(Math.random() * 50) + 10;
    const reach = 45000;

    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dataPoints = labels.map(() =>
      Math.floor(Math.random() * 30) + 5
    );

    res.json({
      totalUsers,
      totalPosts,
      engagement,
      reach,
      labels,
      dataPoints,
    });
  } catch (err) {
    res.status(500).json({ message: "Dashboard error" });
  }
};
