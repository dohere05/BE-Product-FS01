// const mysql = require("mysql2");
// const pool = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "@LBD2005???do",
//   database: "ecommerce_db",
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });
// const promisePool = pool.promise();

// module.exports = promisePool;

const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ecommerce_db", "root", "@LBD2005???do", {
  host: "localhost",
  dialect: "mysql",
});

checkConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Kết nối thành công.");
  } catch (error) {
    console.error("Không thể kết nối đến cơ sở dữ liệu:", error);
  }
};

checkConnection();

module.exports = sequelize;
