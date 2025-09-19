const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const students = await getAllStudents(req.query);
    res.json({ students });

});

const handleAddStudent = asyncHandler(async (req, res) => {
  
    const payload = req.body;
    const message = await addNewStudent(payload)
    res.json(message);

});

const handleUpdateStudent = asyncHandler(async (req, res) => {

    const payload = {
      userId: req.params.id,
      ...req.body
    };
    const message = await updateStudent(payload);
    res.json(message);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const student = await getStudentDetail(id);
    res.json(student)

});

const handleStudentStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const userId = parseInt(req.params.id)
    const reviewerId = req.user.id;
    const payload = {userId, reviewerId, status}

    const message = await setStudentStatus(payload)
    res.json(message)
Id
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
};
