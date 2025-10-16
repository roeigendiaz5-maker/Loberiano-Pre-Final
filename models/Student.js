module.exports = (sequelize,DataTypes) => {
    const Student = sequelize.define("Student",
        Student_id: {
            type: DataTypes.INTEGER,
            primarykey: true,
            autoIncrement: true
        },
        fullname: {
            type: DataTypes.STRING,
            
        }

    )
}