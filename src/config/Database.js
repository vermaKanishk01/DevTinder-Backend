const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://NamasteNodeJS:namasteNodeJS001@cluster0.sx2sjfy.mongodb.net/devTinder"
    )
}

module.exports = connectDB;