
const { DataTypes } = require("sequelize");
const sequelize = require("./sequelize");

const Post = sequelize.define("Post", 
    {      
        fullname: {
            type: DataTypes.STRING,
            allowNull: false
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        verification_token: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        is_verified: {
            type: DataTypes.BOOLEAN,
            allowNull: true
        },
        

        
        // title: {
        //     type: DataTypes.STRING,
        //     allowNull: false
        // },
        // content: {
        //     type: DataTypes.TEXT,
        //     allowNull: true
        // }
    }, {
        tableName: "users",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Post;