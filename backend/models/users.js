const mongoose = require('mongoose');
mongoose.set('strictQuery', true)
const userSchema = mongoose.Schema({
  username: String,
  password: String,
  token: String,
  canBookmark: Boolean,
});

const User = mongoose.model('users', userSchema);

module.exports = User;