let users = [
  { id: 1, name: 'bati' },
  { id: 2, name: 'alazar' },
  { id: 3, name: 'oliyad' }
];

// Get all users
exports.getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
};

// Get user by ID
exports.getUserById = (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${userId} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
};

// Create new user
exports.createUser = (req, res) => {
  const newUser = req.body;

  if (!newUser.name) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a name for the user'
    });
  }

  // Generating a new id (assuming id increments)
  newUser.id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
};

// Update user by ID
exports.updateUser = (req, res) => {
  const userId = parseInt(req.params.id);
  const updatedUser = req.body;
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${userId} not found`
    });
  }

  users[userIndex] = { ...updatedUser, id: userId };

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: users[userIndex]
  });
};

// Delete user by ID
exports.deleteUser = (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${userId} not found`
    });
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
    data: deletedUser
  });
};
