import * as AuthService from '../services/AuthServices.js'; // ✅ fixed filename

export const registerStudent = async (req, res) => {
    const { firstName, lastName, dob, course, major, status, address } = req.body;
    try {
        const studentProfile = { firstName, lastName, dob, course, major, status, address };

        const response = await AuthService.registerStudent(studentProfile);
        res.status(201).json({
            success: true,
            message: response
        });
    } catch (error) {
        console.error(error);
        if (error.message === "All fields are required")
            return res.status(400).json({ success: false, message: error.message });

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}