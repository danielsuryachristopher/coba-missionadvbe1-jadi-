
const { DataTypes } = require("sequelize");
const sequelize = require("./sequelize");

const Post = sequelize.define("Post", 
    {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: "posts",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Post;