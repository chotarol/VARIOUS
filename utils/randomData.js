function generateRandomEmail() {
  const timestamp = Date.now();
  return `testuser_${timestamp}@mail.com`;
}

module.exports = { generateRandomEmail };0.