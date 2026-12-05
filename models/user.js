var mongoose = require('mongoose');
var crypto = require('crypto');
var Schema = mongoose.Schema;

var userSchema = new Schema({
  username: { type: String, unique: true, required: true },
  hashedPassword: { type: String, required: true },
  salt: { type: String, required: true },
  created: { type: Date, default: Date.now }
});

userSchema.virtual('password').set(function(password) {
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hashedPassword = this.encryptPassword(password);
});

userSchema.methods.encryptPassword = function(password) {
  return crypto.scryptSync(password, this.salt, 64).toString('hex');
};

userSchema.methods.checkPassword = function(password) {
  var actual = Buffer.from(this.encryptPassword(password), 'hex');
  var expected = Buffer.from(this.hashedPassword, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
};

module.exports.User = mongoose.model('User', userSchema);
