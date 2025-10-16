module.exports =(sequelize, Datatypes) => {
    const Course = sequelize.define("Course",{
        title: {
            type: Datatypes.STRING,
            allowNull: false 
        },
        units: {
            type: Datatypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
            },
        },
    },
     Course.associate = (models) => {
        Course.hasMany(models.Enrollment);
     }
    )
}